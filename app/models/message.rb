class Message < ApplicationRecord
  belongs_to :chat
  MAX_USER_MESSAGES = 10

  validate :user_message_limit, -> { role == "user"}

  def user_message_limit
    if chat.messages.where(role: "user").count >= MAX_USER_MESSAGES
      errors.add(:content, "too many messages in this chat")
    end
  end
end
