import Foundation
import AVFoundation
import CoreVideo
for filename in CommandLine.arguments.dropFirst() {
 do {
  let asset = AVURLAsset(url: URL(fileURLWithPath: filename))
  guard let track = asset.tracks(withMediaType: .video).first else { print("No video: \(filename)"); continue }
  let reader = try AVAssetReader(asset: asset)
  let output = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
  output.alwaysCopiesSampleData = false
  reader.add(output)
  let started = reader.startReading()
  var frames = 0
  while output.copyNextSampleBuffer() != nil { frames += 1 }
  let result: [String:Any] = ["file":filename,"started":started,"frames":frames,"status":reader.status.rawValue,"error":reader.error?.localizedDescription ?? ""]
  let data=try JSONSerialization.data(withJSONObject:result,options:[.sortedKeys]);print(String(data:data,encoding:.utf8)!)
 } catch { print("ERROR \(filename): \(error)") }
}
