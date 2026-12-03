require 'vips'
raise 'Local development only' unless Rails.env.development?
ws = Workspace.find_by!(slug: 'instagram-week-guide-demo')
files = ['/Users/burg/git/articles/static/img/workshops/style-ai-lookbook-hair-makeup-accessories/styled-look.webp', '/Users/burg/git/articles/static/img/workshops/reuse-lookbook-creative-direction-templates/new-shirt-result.webp']
ws.prompts.where.not(archived_at: nil).each_with_index do |prompt, i|
  image = Vips::Image.new_from_file(files.fetch(i)).autorot
  width = [image.width, (image.height * 0.8).ceil].max
  prepared = image.embed((width-image.width)/2,0,width,image.height,extend: :background,background: [236,233,229]).resize(1200.0/width)
  path = Rails.root.join("tmp/instagram-guide/replacement-#{i}.jpg")
  prepared.jpegsave(path.to_s, Q: 92)
  prompt.images.detach
  prompt.images.attach(io: File.open(path),filename:"week-look-#{i}.jpg",content_type:'image/jpeg',metadata:{width:prepared.width,height:prepared.height,analyzed:true,identified:true})
end
ws.prompts.update_all(archived_at: nil, chat_session_id: nil, chat_message_id: nil, agent_skill_id: nil)
puts 'Seven visible demo images prepared'
