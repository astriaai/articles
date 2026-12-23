import Foundation
import Vision
let dir=URL(fileURLWithPath:CommandLine.arguments[1])
let files=(try FileManager.default.contentsOfDirectory(at:dir,includingPropertiesForKeys:nil)).filter{$0.pathExtension=="png"}.sorted{$0.lastPathComponent<$1.lastPathComponent}
var output:[[String:Any]]=[]
for f in files {
 let req=VNRecognizeTextRequest();req.recognitionLevel = .accurate;req.usesLanguageCorrection=false
 do {try VNImageRequestHandler(url:f,options:[:]).perform([req]);let words=(req.results ?? []).compactMap{$0.topCandidates(1).first?.string}.joined(separator:"\n"); output.append(["frame":f.lastPathComponent,"text":words])} catch {output.append(["frame":f.lastPathComponent,"error":error.localizedDescription])}
}
let data=try JSONSerialization.data(withJSONObject:output,options:[.prettyPrinted,.sortedKeys]);print(String(data:data,encoding:.utf8)!)
