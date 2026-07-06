package com.example.gym.Service;

import com.example.gym.Entity.Members;
import com.example.gym.Repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class MemberService {
    @Autowired
    private MemberRepository memberRepository;
    public List<Members> getMembers() {
        return memberRepository.findAll();
    }

    public String addMember(Members members) {
        memberRepository.save(members);
        return "Member added";
    }

    public String updateMember(Members members) {
        memberRepository.save(members);
        return "Member updated";
    }

    public String deleteMember(String email) {
        memberRepository.deleteById(email);
        return "Member deleted";
    }
}
