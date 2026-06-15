package com.hr.leave.controller;

import com.hr.leave.dto.LeaveDto;
import com.hr.leave.service.LeaveService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    @PostMapping
    public ResponseEntity<LeaveDto.Response> createLeave(@Valid @RequestBody LeaveDto.CreateRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(leaveService.createLeaveRequest(request));
    }

    @GetMapping
    public ResponseEntity<List<LeaveDto.Response>> getAllLeaves() {
        return ResponseEntity.ok(leaveService.getAllLeaveRequests());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeaveDto.Response> getLeave(@PathVariable Long id) {
        return ResponseEntity.ok(leaveService.getLeaveById(id));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveDto.Response>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(leaveService.getLeavesByEmployee(employeeId));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<LeaveDto.Response>> getPending() {
        return ResponseEntity.ok(leaveService.getPendingLeaves());
    }

    @PutMapping("/{id}/process")
    public ResponseEntity<LeaveDto.Response> processLeave(@PathVariable Long id,
                                                           @Valid @RequestBody LeaveDto.ApprovalRequest request) {
        return ResponseEntity.ok(leaveService.processLeaveRequest(id, request));
    }
}
