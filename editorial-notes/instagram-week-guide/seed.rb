require 'open-uri'
require 'vips'
raise 'Local development only' unless Rails.env.development?
user = User.find_by!(email: 'burgalon@gmail.com')
ws = Workspace.find_or_create_by!(slug: 'instagram-week-guide-demo') { |w| w.user = user; w.title = 'Instagram week — Demo' }
source_ids = [47679957, 47679953, 47679952, 47679951, 47679956, 47679955, 47679948]
if ws.prompts.empty?
  source_ids.reverse.each do |id|
    source = Prompt.find(id)
    blob = source.images.first.blob
    bytes = URI.open("https://md.astria.ai/#{blob.key}").read
    image = Vips::Image.new_from_buffer(bytes, '').autorot
    width = [image.width, (image.height * 0.8).ceil].max
    prepared = image.embed((width - image.width) / 2, 0, width, image.height, extend: :background, background: [236, 233, 229]).resize(1200.0 / width)
    file = Rails.root.join("tmp/instagram-guide/image-#{id}.jpg")
    prepared.jpegsave(file.to_s, Q: 92)
    attrs = source.attributes.except('id', 'idempotency_key').merge('workspace_id' => ws.id, 'created_at' => Time.current, 'updated_at' => Time.current, 'ar' => '4:5')
    prompt_id = Prompt.insert_all!([attrs]).rows.first.first
    Prompt.find(prompt_id).images.attach(io: File.open(file), filename: "look-#{id}.jpg", content_type: 'image/jpeg', service_name: 'local', metadata: {width: prepared.width, height: prepared.height, analyzed: true, identified: true})
  end
end
File.write(Rails.root.join('tmp/instagram-guide/demo.json'), {workspace_id: ws.id, prompt_ids: ws.prompts.pluck(:id), source_ids: source_ids}.to_json)
puts({workspace_id: ws.id, images: ws.prompts.count}.to_json)
