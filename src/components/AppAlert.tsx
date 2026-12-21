import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

//부모가 보내는 데이터를 props라고 부름.
// (부모가 자식에게 내려주는데 항상 부모꺼만 내려보낼 수 있음.
// 자식이 해당하는 데이터를 수정, 형제에게 전송 불가. 하극상 안 됨. 형제끼리 데이터 주고받는 것 안 됨.)
type AppAlertProps = {
  message: string
  onClose: () => void
}
//메시지가 있을 때만 AppAlert 실행
function AppAlert({ message, onClose }: AppAlertProps) {
  return (
    <AlertDialog open={message !== ''}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>알림</AlertDialogTitle>
          <AlertDialogDescription>{message}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction onClick={onClose}>확인</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default AppAlert
