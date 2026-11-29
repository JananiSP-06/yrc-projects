package com.disasterready.service;

import com.disasterready.dto.SafetyTipDto;
import com.disasterready.dto.SafetyTipRequest;
import com.disasterready.entity.Disaster;
import com.disasterready.entity.SafetyTip;
import com.disasterready.entity.Stage;
import com.disasterready.exception.ResourceNotFoundException;
import com.disasterready.repository.DisasterRepository;
import com.disasterready.repository.SafetyTipRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminTipService {

    private final SafetyTipRepository tips;
    private final DisasterRepository disasters;

    public AdminTipService(SafetyTipRepository tips, DisasterRepository disasters) {
        this.tips = tips;
        this.disasters = disasters;
    }

    public SafetyTipDto create(SafetyTipRequest r) {
        SafetyTip tip = new SafetyTip(r.title().trim(), r.description().trim(), disasterOrNull(r.disasterId()), Stage.parse(r.stage()));
        return SafetyTipDto.from(tips.save(tip));
    }

    public SafetyTipDto update(Long id, SafetyTipRequest r) {
        SafetyTip tip = find(id);
        tip.setTitle(r.title().trim());
        tip.setDescription(r.description().trim());
        tip.setStage(Stage.parse(r.stage()));
        tip.setDisaster(disasterOrNull(r.disasterId()));
        return SafetyTipDto.from(tips.save(tip));
    }

    public void delete(Long id) {
        tips.delete(find(id));
    }

    private Disaster disasterOrNull(Long disasterId) {
        if (disasterId == null) {
            return null;
        }
        return disasters.findById(disasterId)
                .orElseThrow(() -> new ResourceNotFoundException("Disaster " + disasterId + " was not found."));
    }

    private SafetyTip find(Long id) {
        return tips.findById(id).orElseThrow(() -> new ResourceNotFoundException("Safety tip " + id + " was not found."));
    }
}
