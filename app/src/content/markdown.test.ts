import { describe, expect, it } from 'vitest'
import { quoteParagraphs } from './markdown'

describe('quoteParagraphs', () => {
  it('splits quoted paragraphs on blank lines and on bare ">" lines', () => {
    const lines = ['> 첫 문단', '> 이어지는 줄', '>', '> 둘째 문단', '', '> 셋째 문단', '', '진행자 메모', '[링크](x)']
    expect(quoteParagraphs(lines)).toEqual(['첫 문단 이어지는 줄', '둘째 문단', '셋째 문단'])
  })
})
