package com.onlinechat.chat.entityy;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Messages {
    private String sender;
    private String content;
    private LocalDateTime timeStamp;
    
	public Messages(String sender, String content) {
		super();
		this.sender = sender;
		this.content = content;
		this.timeStamp = LocalDateTime.now();
	}
}
