import { act, renderHook } from '@testing-library/react';

import { describe, expect, it } from 'vitest';

import { getInitialGroupPositions } from '../utils/constellationLayout';

import { useSkillInteraction } from './useSkillInteraction';

describe('useSkillInteraction', () => {
    it('starts without a selected or dragged category', () => {
        const { result } = renderHook(useSkillInteraction);

        expect(result.current.selectedId).toBeNull();

        expect(result.current.draggingId).toBeNull();
    });

    it('initializes the five category positions', () => {
        const { result } = renderHook(useSkillInteraction);

        expect(result.current.positions).toEqual(getInitialGroupPositions());
    });

    it('restores the original arrangement when reset', () => {
        const { result } = renderHook(useSkillInteraction);

        act(() => {
            result.current.reset();
        });

        expect(result.current.positions).toEqual(getInitialGroupPositions());

        expect(result.current.selectedId).toBeNull();

        expect(result.current.draggingId).toBeNull();
    });
});
