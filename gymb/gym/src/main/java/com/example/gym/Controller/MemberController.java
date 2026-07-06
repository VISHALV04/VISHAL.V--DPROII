package com.example.gym.Controller;

import com.example.gym.Entity.Members;
import com.example.gym.Service.MemberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/members")
@RestController
public class MemberController {
    @Autowired
    private MemberService memberService;
    @GetMapping("/view-members")
    public List<Members> getMembers() {
        return memberService.getMembers();
    }

    @PostMapping("/add-member")
    public String addMember(@RequestBody Members members) {
        return memberService.addMember(members);
    }

    @PutMapping("/update-member")
    public String updateMember(@RequestBody Members members) {
        return memberService.updateMember(members);
    }
    @DeleteMapping("/delete-member/{email}")
    public String deleteMember(@PathVariable String email) {
        return memberService.deleteMember(email);
    }
}
