import type { ActionButton } from '../types/config'

export function useSeparatorButtonTarget(props: { stem?: string, extension?: string }) {
  const appConfig = useAppConfig()

  return (button: ActionButton) => {
    const { repo, branch, dir } = appConfig.app.meta.github || {}
    if (button.action === 'github-edit') {
      return repo && props.stem
        ? `https://github.com/${repo}/edit/${branch}/${dir}/${props.stem}.${props.extension || 'md'}`
        : undefined
    }
    if (button.action === 'report-github-issue')
      return repo ? `https://github.com/${repo}/issues/new` : undefined

    return button.to
  }
}
