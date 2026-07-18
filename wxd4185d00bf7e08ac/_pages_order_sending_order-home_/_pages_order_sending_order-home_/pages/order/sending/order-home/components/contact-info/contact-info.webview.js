$gwx24_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_3 || [];
function gz$gwx24_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'contact-info '],[[7],[3,'expressType']],[3,' '],[[2,'?:'],[[7],[3,'isScanmeBatchOrder']],[1,'batch-order'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'isFamilyAffection']],[[2,'!'],[[7],[3,'isSki']]]],[1,'family-affection'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'showSenderIdCardTips']],[1,'has-idcard-tips'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSki']],[1,'is-ski'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'isEReturn']],[[2,'!'],[[6],[[7],[3,'receiveAddress']],[3,'locationCode']]]],[1,'is-e-return'],[1,'']]])
Z([[2,'&&'],[[7],[3,'isFamilyAffection']],[[2,'!'],[[7],[3,'isSki']]]])
Z([3,'icon-family-affection'])
Z([a,[[7],[3,'imageCDNPath']],[3,'family-affection.png']])
Z([[2,'!'],[[7],[3,'isScanmeBatchOrder']]])
Z([3,'v-line-box'])
Z([3,'v-line'])
Z([3,'aspectFill'])
Z([a,z[3][1],[3,'higher-dashed-new.png']])
Z([3,'sender-area'])
Z(z[4])
Z([a,[3,'v-line-reverse '],[[2,'?:'],[[7],[3,'showSenderIdCardTips']],[1,'bottom-shorter'],[1,'']]])
Z([[7],[3,'isShowReverse']])
Z([3,'reverseAddress'])
Z([3,'reverse'])
Z([a,z[3][1],[3,'address-reverse.svg']])
Z([a,[3,'contact new-contact sender-side '],z[0][2],z[0][3],[[2,'?:'],[[7],[3,'showSenderIdCardTips']],[1,''],[1,'bottom-line']]])
Z([a,[3,'icon icon-content icon-send '],z[0][2]])
Z([3,'寄'])
Z([a,[3,'user-info '],z[0][2]])
Z([3,'gosend'])
Z([[6],[[7],[3,'sendAddress']],[3,'locationCode']])
Z([3,'editSendAddress'])
Z([a,[3,'content '],z[0][2],z[0][3],[[2,'?:'],[[7],[3,'isSendingWhenReceiving']],[1,'padding-right-smaller'],[1,'']]])
Z([3,'修改寄件人信息'])
Z([a,[3,'name-tel '],z[0][2]])
Z([a,[3,'name '],[[2,'?:'],[[7],[3,'isSendingWhenReceiving']],[1,'gray-contact'],[1,'']]])
Z([a,[[2,'||'],[[6],[[7],[3,'sendAddress']],[3,'contactName']],[1,'请完善寄件人信息']]])
Z([a,[3,'tel '],z[26][2]])
Z([a,[[12],[[6],[[7],[3,'encrypted']],[3,'telEncrypt']],[[5],[[2,'||'],[[6],[[7],[3,'sendAddress']],[3,'contactTel']],[[6],[[7],[3,'sendAddress']],[3,'contactPhone']]]]]])
Z([3,'alterSendInfo'])
Z([[6],[[7],[3,'sendAddress']],[3,'contactName']])
Z([[6],[[7],[3,'sendAddress']],[3,'contactPhone']])
Z([[6],[[7],[3,'sendAddress']],[3,'contactTel']])
Z(z[0][2])
Z([[7],[3,'idCardName']])
Z([[7],[3,'initialOrderNo']])
Z([[7],[3,'onBindMobile']])
Z([a,[3,'address '],z[0][2]])
Z([3,'address'])
Z([a,[[6],[[7],[3,'sendAddress']],[3,'province']],[[6],[[7],[3,'sendAddress']],[3,'city']],[[6],[[7],[3,'sendAddress']],[3,'county']],[[6],[[7],[3,'sendAddress']],[3,'address']]])
Z([3,'writeSendAddress'])
Z([3,'content'])
Z([3,'寄件人信息'])
Z([a,z[25][1],z[0][2]])
Z([3,'寄件人信息'])
Z([a,[3,'address_tip '],z[0][2]])
Z([3,'请输入真实姓名'])
Z([[7],[3,'showCxFtgAddrBubble']])
Z([3,'onCloseCxFtgBubble'])
Z([3,'onUseCxFtgAddr'])
Z([[7],[3,'cxFtgInfo']])
Z([3,'是否使用门店地址作为寄件地址？'])
Z([[2,'&&'],[[6],[[7],[3,'recommondSendAddress']],[3,'addressId']],[[2,'!'],[[6],[[7],[3,'cxFtgInfo']],[3,'address']]]])
Z([1,5000])
Z([3,'onClearRecommondAddress'])
Z([3,'onCloseRecommondAddress'])
Z([3,'onUseRecommondAddress'])
Z([[7],[3,'recommondSendAddress']])
Z([3,'您有以下地址记录，是否使用？'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSendingWhenReceiving']]],[[2,'!'],[[7],[3,'isEscapeOrder']]]])
Z([3,'selectSendAddressFomAddressBook'])
Z([a,[3,'address-book '],z[0][2]])
Z([3,'寄件人地址簿'])
Z([3,'address-nav'])
Z([3,'地址簿'])
Z([[7],[3,'showSenderIdCardTips']])
Z([3,'show-idcard-tips'])
Z([a,[[7],[3,'senderIdCardTips']]])
Z(z[4])
Z([[7],[3,'appShareSenderOrder']])
Z([3,'contact new-contact normal'])
Z([a,[3,'icon icon-content icon-receive '],z[0][2]])
Z([3,'收'])
Z([[7],[3,'selectPivacyProtection']])
Z([3,'encry-container'])
Z([3,'encry-flex-between'])
Z([3,'encry-name'])
Z([a,[[6],[[6],[[7],[3,'receiveAddress']],[3,'contactName']],[1,0]],[3,'**']])
Z([3,'encry-phone'])
Z([a,[[12],[[6],[[7],[3,'encrypted']],[3,'telEncrypt']],[[5],[[5],[[5],[[2,'||'],[[6],[[7],[3,'receiveAddress']],[3,'contactTel']],[[6],[[7],[3,'receiveAddress']],[3,'contactPhone']]]],[1,1]],[1,8]]]])
Z([3,'encry-label'])
Z([3,'(对方信息已加密)'])
Z([3,'encry-addr'])
Z([a,[[6],[[7],[3,'receiveAddress']],[3,'province']],[3,'*********']])
Z([3,'user-info normal'])
Z([3,'goreceive'])
Z([3,'content normal'])
Z([[9],[[9],[[9],[[9],[[8],'expressType',[[7],[3,'expressType']]],[[8],'receiveAddress',[[7],[3,'receiveAddress']]]],[[8],'incompleteOrderDetail',[[7],[3,'incompleteOrderDetail']]]],[[8],'HIDDEN_ADDRESS_FLAG',[[7],[3,'HIDDEN_ADDRESS_FLAG']]]],[[8],'POSTAL_ADDR_DISPLAY_NAME',[[7],[3,'POSTAL_ADDR_DISPLAY_NAME']]]])
Z([3,'receiver-address-edit'])
Z([a,[3,'contact new-contact receiver-side '],z[0][2]])
Z(z[4])
Z([3,'v-line-mask'])
Z([a,z[72][1],z[0][2]])
Z(z[73])
Z([a,z[19][1],z[0][2]])
Z(z[86])
Z([[6],[[7],[3,'receiveAddress']],[3,'locationCode']])
Z([3,'editReceiveAddress'])
Z([a,z[23][1],z[0][2],z[0][3],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'addressBpsHighControlInfo']],[3,'isControlStrategy']],[[6],[[7],[3,'addressBpsHighControlInfo']],[3,'notificationMsg']]],[1,'padding-bottom-smaller'],[1,'']]])
Z([3,'修改收件人信息'])
Z(z[88])
Z(z[89])
Z([[7],[3,'hasInvite']])
Z([3,'writeReceiveAddress'])
Z(z[42])
Z([3,'收件人信息'])
Z([a,z[25][1],z[0][2]])
Z([a,[[2,'?:'],[[7],[3,'hasInvite']],[1,'好友未填写信息'],[1,'收件人信息']]])
Z([a,z[46][1],z[0][2]])
Z([a,[[2,'?:'],[[7],[3,'hasInvite']],[1,'提醒好友，我们会在对方填写后通知您'],[1,'点击填写收件地址']]])
Z([[7],[3,'isEReturn']])
Z(z[104])
Z(z[42])
Z(z[106])
Z([3,'name-tel'])
Z([3,'请上传电商退货截图'])
Z([a,z[46][1],z[0][2]])
Z([3,'支持多个电商平台'])
Z(z[111])
Z(z[104])
Z(z[42])
Z(z[106])
Z(z[115])
Z([3,'请填写退货地址'])
Z([a,z[46][1],z[0][2]])
Z([3,'支持一键粘贴、图片识别'])
Z(z[104])
Z(z[42])
Z(z[106])
Z([a,z[25][1],z[0][2]])
Z([3,'收件人信息'])
Z([[7],[3,'supportPostalAddrInfo']])
Z([a,z[46][1],z[0][2]])
Z([3,'支持'])
Z([3,'suport_sf_id'])
Z([a,[[7],[3,'POSTAL_ADDR_DISPLAY_NAME']]])
Z([3,'、智能填写、图片识别'])
Z([a,z[46][1],z[0][2]])
Z([3,'支持智能填写，文本导入、图片识别'])
Z(z[111])
Z([3,'toEReturnUploadPage'])
Z([3,'e-return-upload'])
Z([3,'#0F1214'])
Z([3,'chevron-right'])
Z([3,'36'])
Z([[2,'!'],[[7],[3,'isEscapeOrder']]])
Z([3,'selectReceiveAddressFormAddressBook'])
Z([a,z[62][1],z[0][2]])
Z([3,'收件人地址簿'])
Z(z[64])
Z(z[65])
Z([[2,'&&'],[[6],[[7],[3,'addressBpsHighControlInfo']],[3,'isControlStrategy']],[[6],[[7],[3,'addressBpsHighControlInfo']],[3,'notificationMsg']]])
Z([3,'address-control-tip'])
Z([a,[3,'* '],[[6],[[7],[3,'addressBpsHighControlInfo']],[3,'notificationMsg']]])
Z([3,'item'])
Z([[7],[3,'scanmeBatchReceiveList']])
Z([3,'index'])
Z([a,[3,'contact new-contact receiver '],z[0][2]])
Z([3,'receive-title'])
Z([3,'order'])
Z([a,[3,'运单'],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'deleteReceiveAddress'])
Z([3,'icon-delete'])
Z([3,'#333333'])
Z([3,'删除收件人'])
Z([[7],[3,'index']])
Z([3,'delete'])
Z([3,'32'])
Z([3,'receive-above'])
Z([a,z[72][1],z[0][2]])
Z(z[73])
Z([a,z[19][1],z[0][2]])
Z(z[86])
Z([[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'locationCode']])
Z([3,'editBatchEvent'])
Z([a,z[23][1],z[0][2]])
Z([[6],[[7],[3,'item']],[3,'receiveAddress']])
Z([3,'修改批量寄件收件人信息'])
Z(z[166])
Z([a,z[25][1],z[0][2]])
Z([3,'name'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'contactName']]])
Z([3,'tel'])
Z([a,[[12],[[6],[[7],[3,'encrypted']],[3,'telEncrypt']],[[5],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'contactTel']],[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'contactPhone']]]]]])
Z([a,z[38][1],z[0][2]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'province']],[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'city']],[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'county']],[[6],[[6],[[7],[3,'item']],[3,'receiveAddress']],[3,'address']]])
Z(z[104])
Z(z[42])
Z(z[106])
Z([a,z[46][1],z[0][2]])
Z(z[131])
Z([[7],[3,'isScanmeBatchOrder']])
Z([3,'editAdditionalInfo'])
Z([3,'receive-below'])
Z([3,'批量寄件补充信息'])
Z(z[166])
Z([3,'pay'])
Z([a,[3,'¥'],[[2,'||'],[[6],[[7],[3,'item']],[3,'totalPrice']],[1,'--']],[3,' '],[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'payWay']],[3,'payWayText']],[1,'']]])
Z([3,'product'])
Z([[6],[[6],[[7],[3,'item']],[3,'packageType']],[3,'name']])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'packageType']],[3,'name']],[1,'']],[3,'，'],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'packageType']],[3,'weight']],[[2,'+'],[[6],[[6],[[7],[3,'item']],[3,'packageType']],[3,'weight']],[1,'公斤']],[1,'']],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'insurance']],[3,'insuranceValue']],[[2,'+'],[[2,'+'],[1,'，保价金额'],[[6],[[6],[[7],[3,'item']],[3,'insurance']],[3,'insuranceValue']]],[1,'元']],[1,'']],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'addedService']],[3,'addedServiceTitle']],[[2,'+'],[1,'，'],[[6],[[6],[[7],[3,'item']],[3,'addedService']],[3,'addedServiceTitle']]],[1,'']]])
Z([3,'托寄物，预估重量，保价金额，增值服务'])
Z(z[143])
Z(z[144])
Z(z[145])
Z([[6],[[7],[3,'item']],[3,'tipsShow']])
Z([3,'tag'])
Z([3,'请补充信息'])
Z([[7],[3,'isSki']])
Z([3,'gotoSkiSlope'])
Z([3,'ski-slope-btn'])
Z([3,'ski-slope-bg'])
Z([3,'选择雪场收寄地址'])
Z([3,'#FFFFFF'])
Z(z[144])
Z(z[145])
Z([[2,'==='],[[7],[3,'expressType']],[[6],[[7],[3,'EXPRESS_TYPE_MAP']],[3,'SCAN_ME']]])
Z([3,'addReveivers'])
Z([a,[3,'add-receiver '],z[0][2],z[0][3],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scanmeBatchReceiveList']],[3,'length']],[1,10]],[1,'isDisable'],[1,'']]])
Z([3,'添加更多收件人'])
Z([3,'add-icon'])
Z([3,'add-text'])
Z([a,[[2,'?:'],[[7],[3,'isScanmeBatchOrder']],[1,'添加更多收件人'],[1,'添加多个收件人']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_3=true;
var x=['./pages/order/sending/order-home/components/contact-info/contact-info.wxml','template/receiver-address-edit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_3_1()
var o4B=e_[x[0]].i
_ai(o4B,x[1],e_,x[0],3,2)
var l5B=_n('view')
_rz(z,l5B,'class',0,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
var xAC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(a6B,xAC)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,4,e,s,gg)){t7B.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',5,e,s,gg)
var fCC=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(oBC,fCC)
_(t7B,oBC)
}
var cDC=_n('view')
_rz(z,cDC,'class',9,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,10,e,s,gg)){hEC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',11,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,12,e,s,gg)){oHC.wxVkey=1
var lIC=_mz(z,'image',['bind:tap',13,'class',1,'src',2],[],e,s,gg)
_(oHC,lIC)
}
oHC.wxXCkey=1
_(hEC,cGC)
}
var aJC=_n('view')
_rz(z,aJC,'class',16,e,s,gg)
var tKC=_n('view')
_rz(z,tKC,'class',17,e,s,gg)
var eLC=_oz(z,18,e,s,gg)
_(tKC,eLC)
_(aJC,tKC)
var bMC=_mz(z,'view',['class',19,'id',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,21,e,s,gg)){oNC.wxVkey=1
var fQC=_mz(z,'view',['bindtap',22,'class',1,'data-content',2],[],e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',25,e,s,gg)
var hSC=_n('text')
_rz(z,hSC,'class',26,e,s,gg)
var oTC=_oz(z,27,e,s,gg)
_(hSC,oTC)
_(cRC,hSC)
var cUC=_n('text')
_rz(z,cUC,'class',28,e,s,gg)
var oVC=_oz(z,29,e,s,gg)
_(cUC,oVC)
_(cRC,cUC)
var lWC=_mz(z,'veriface-bubble',['bind:alterSendInfo',30,'contactName',1,'contactPhone',2,'contactTel',3,'expressType',4,'idCardName',5,'initialOrderNo',6,'onBindMobile',7],[],e,s,gg)
_(cRC,lWC)
_(fQC,cRC)
var aXC=_mz(z,'view',['class',38,'id',1],[],e,s,gg)
var tYC=_oz(z,40,e,s,gg)
_(aXC,tYC)
_(fQC,aXC)
_(oNC,fQC)
}
else{oNC.wxVkey=2
var eZC=_mz(z,'view',['bindtap',41,'class',1,'data-content',2],[],e,s,gg)
var b1C=_n('view')
_rz(z,b1C,'class',44,e,s,gg)
var o2C=_oz(z,45,e,s,gg)
_(b1C,o2C)
_(eZC,b1C)
var x3C=_n('view')
_rz(z,x3C,'class',46,e,s,gg)
var o4C=_oz(z,47,e,s,gg)
_(x3C,o4C)
_(eZC,x3C)
_(oNC,eZC)
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,48,e,s,gg)){xOC.wxVkey=1
var f5C=_mz(z,'recommond-address-bubble',['bind:closeRecommondAddress',49,'bind:useRecommondAddress',1,'recommondSendAddress',2,'title',3],[],e,s,gg)
_(xOC,f5C)
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,53,e,s,gg)){oPC.wxVkey=1
var c6C=_mz(z,'recommond-address-bubble',['autoCloseDelay',54,'bind:clearRecommondAddress',1,'bind:closeRecommondAddress',2,'bind:useRecommondAddress',3,'recommondSendAddress',4,'title',5],[],e,s,gg)
_(oPC,c6C)
}
oNC.wxXCkey=1
oNC.wxXCkey=3
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
_(aJC,bMC)
var h7C=_v()
_(aJC,h7C)
if(_oz(z,60,e,s,gg)){h7C.wxVkey=1
var o8C=_mz(z,'view',['bindtap',61,'class',1,'data-content',2],[],e,s,gg)
var c9C=_n('view')
_rz(z,c9C,'class',64,e,s,gg)
var o0C=_oz(z,65,e,s,gg)
_(c9C,o0C)
_(o8C,c9C)
_(h7C,o8C)
}
h7C.wxXCkey=1
_(cDC,aJC)
var oFC=_v()
_(cDC,oFC)
if(_oz(z,66,e,s,gg)){oFC.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',67,e,s,gg)
var aBD=_oz(z,68,e,s,gg)
_(lAD,aBD)
_(oFC,lAD)
}
hEC.wxXCkey=1
oFC.wxXCkey=1
_(l5B,cDC)
var e8B=_v()
_(l5B,e8B)
if(_oz(z,69,e,s,gg)){e8B.wxVkey=1
var tCD=_v()
_(e8B,tCD)
if(_oz(z,70,e,s,gg)){tCD.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',71,e,s,gg)
var xGD=_n('view')
_rz(z,xGD,'class',72,e,s,gg)
var oHD=_oz(z,73,e,s,gg)
_(xGD,oHD)
_(bED,xGD)
var oFD=_v()
_(bED,oFD)
if(_oz(z,74,e,s,gg)){oFD.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',75,e,s,gg)
var cJD=_n('view')
_rz(z,cJD,'class',76,e,s,gg)
var hKD=_n('view')
var oLD=_n('text')
_rz(z,oLD,'class',77,e,s,gg)
var cMD=_oz(z,78,e,s,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('text')
_rz(z,oND,'class',79,e,s,gg)
var lOD=_oz(z,80,e,s,gg)
_(oND,lOD)
_(hKD,oND)
_(cJD,hKD)
var aPD=_n('text')
_rz(z,aPD,'class',81,e,s,gg)
var tQD=_oz(z,82,e,s,gg)
_(aPD,tQD)
_(cJD,aPD)
_(fID,cJD)
var eRD=_n('view')
_rz(z,eRD,'class',83,e,s,gg)
var bSD=_oz(z,84,e,s,gg)
_(eRD,bSD)
_(fID,eRD)
_(oFD,fID)
}
else{oFD.wxVkey=2
var oTD=_mz(z,'view',['class',85,'id',1],[],e,s,gg)
var xUD=_n('view')
_rz(z,xUD,'class',87,e,s,gg)
var oVD=_v()
_(xUD,oVD)
var fWD=_oz(z,89,e,s,gg)
var cXD=_gd(x[0],fWD,e_,d_)
if(cXD){
var hYD=_1z(z,88,e,s,gg) || {}
var cur_globalf=gg.f
oVD.wxXCkey=3
cXD(hYD,hYD,oVD,gg)
gg.f=cur_globalf
}
else _w(fWD,x[0],4,3984)
_(oTD,xUD)
_(oFD,oTD)
}
oFD.wxXCkey=1
_(tCD,bED)
}
else{tCD.wxVkey=2
var oZD=_n('view')
_rz(z,oZD,'class',90,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,91,e,s,gg)){c1D.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',92,e,s,gg)
_(c1D,o2D)
}
var l3D=_n('view')
_rz(z,l3D,'class',93,e,s,gg)
var a4D=_oz(z,94,e,s,gg)
_(l3D,a4D)
_(oZD,l3D)
var t5D=_mz(z,'view',['class',95,'id',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,97,e,s,gg)){e6D.wxVkey=1
var b7D=_mz(z,'view',['bindtap',98,'class',1,'data-content',2],[],e,s,gg)
var o8D=_v()
_(b7D,o8D)
var x9D=_oz(z,102,e,s,gg)
var o0D=_gd(x[0],x9D,e_,d_)
if(o0D){
var fAE=_1z(z,101,e,s,gg) || {}
var cur_globalf=gg.f
o8D.wxXCkey=3
o0D(fAE,fAE,o8D,gg)
gg.f=cur_globalf
}
else _w(x9D,x[0],4,4703)
_(e6D,b7D)
}
else{e6D.wxVkey=2
var cBE=_v()
_(e6D,cBE)
if(_oz(z,103,e,s,gg)){cBE.wxVkey=1
var hCE=_mz(z,'view',['bindtap',104,'class',1,'data-content',2],[],e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',107,e,s,gg)
var cEE=_oz(z,108,e,s,gg)
_(oDE,cEE)
_(hCE,oDE)
var oFE=_n('view')
_rz(z,oFE,'class',109,e,s,gg)
var lGE=_oz(z,110,e,s,gg)
_(oFE,lGE)
_(hCE,oFE)
_(cBE,hCE)
}
else if(_oz(z,111,e,s,gg)){cBE.wxVkey=2
var aHE=_mz(z,'view',['bindtap',112,'class',1,'data-content',2],[],e,s,gg)
var tIE=_n('view')
_rz(z,tIE,'class',115,e,s,gg)
var eJE=_oz(z,116,e,s,gg)
_(tIE,eJE)
_(aHE,tIE)
var bKE=_n('view')
_rz(z,bKE,'class',117,e,s,gg)
var oLE=_oz(z,118,e,s,gg)
_(bKE,oLE)
_(aHE,bKE)
_(cBE,aHE)
}
else if(_oz(z,119,e,s,gg)){cBE.wxVkey=3
var xME=_mz(z,'view',['bindtap',120,'class',1,'data-content',2],[],e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',123,e,s,gg)
var fOE=_oz(z,124,e,s,gg)
_(oNE,fOE)
_(xME,oNE)
var cPE=_n('view')
_rz(z,cPE,'class',125,e,s,gg)
var hQE=_oz(z,126,e,s,gg)
_(cPE,hQE)
_(xME,cPE)
_(cBE,xME)
}
else{cBE.wxVkey=4
var oRE=_mz(z,'view',['bindtap',127,'class',1,'data-content',2],[],e,s,gg)
var oTE=_n('view')
_rz(z,oTE,'class',130,e,s,gg)
var lUE=_oz(z,131,e,s,gg)
_(oTE,lUE)
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,132,e,s,gg)){cSE.wxVkey=1
var aVE=_n('view')
_rz(z,aVE,'class',133,e,s,gg)
var tWE=_oz(z,134,e,s,gg)
_(aVE,tWE)
var eXE=_n('text')
_rz(z,eXE,'class',135,e,s,gg)
var bYE=_oz(z,136,e,s,gg)
_(eXE,bYE)
_(aVE,eXE)
var oZE=_oz(z,137,e,s,gg)
_(aVE,oZE)
_(cSE,aVE)
}
else{cSE.wxVkey=2
var x1E=_n('view')
_rz(z,x1E,'class',138,e,s,gg)
var o2E=_oz(z,139,e,s,gg)
_(x1E,o2E)
_(cSE,x1E)
}
cSE.wxXCkey=1
_(cBE,oRE)
}
cBE.wxXCkey=1
}
e6D.wxXCkey=1
_(oZD,t5D)
var f3E=_v()
_(oZD,f3E)
if(_oz(z,140,e,s,gg)){f3E.wxVkey=1
var c4E=_mz(z,'svg',['bind:tap',141,'class',1,'color',2,'icon',3,'size',4],[],e,s,gg)
_(f3E,c4E)
}
else if(_oz(z,146,e,s,gg)){f3E.wxVkey=2
var h5E=_mz(z,'view',['bindtap',147,'class',1,'data-content',2],[],e,s,gg)
var o6E=_n('view')
_rz(z,o6E,'class',150,e,s,gg)
var c7E=_oz(z,151,e,s,gg)
_(o6E,c7E)
_(h5E,o6E)
_(f3E,h5E)
}
f3E.wxXCkey=1
f3E.wxXCkey=3
c1D.wxXCkey=1
_(tCD,oZD)
}
var eDD=_v()
_(e8B,eDD)
if(_oz(z,152,e,s,gg)){eDD.wxVkey=1
var o8E=_n('view')
_rz(z,o8E,'class',153,e,s,gg)
var l9E=_oz(z,154,e,s,gg)
_(o8E,l9E)
_(eDD,o8E)
}
tCD.wxXCkey=1
tCD.wxXCkey=3
eDD.wxXCkey=1
}
else{e8B.wxVkey=2
var a0E=_v()
_(e8B,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_n('view')
_rz(z,oFF,'class',158,bCF,eBF,gg)
var fGF=_n('view')
_rz(z,fGF,'class',159,bCF,eBF,gg)
var cHF=_n('view')
_rz(z,cHF,'class',160,bCF,eBF,gg)
var hIF=_oz(z,161,bCF,eBF,gg)
_(cHF,hIF)
_(fGF,cHF)
var oJF=_mz(z,'svg',['bindtap',162,'class',1,'color',2,'data-content',3,'data-index',4,'icon',5,'size',6],[],bCF,eBF,gg)
_(fGF,oJF)
_(oFF,fGF)
var cKF=_n('view')
_rz(z,cKF,'class',169,bCF,eBF,gg)
var oLF=_n('view')
_rz(z,oLF,'class',170,bCF,eBF,gg)
var lMF=_oz(z,171,bCF,eBF,gg)
_(oLF,lMF)
_(cKF,oLF)
var aNF=_mz(z,'view',['class',172,'id',1],[],bCF,eBF,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,174,bCF,eBF,gg)){tOF.wxVkey=1
var bQF=_mz(z,'view',['bindtap',175,'class',1,'data-address',2,'data-content',3,'data-index',4],[],bCF,eBF,gg)
var oRF=_n('view')
_rz(z,oRF,'class',180,bCF,eBF,gg)
var xSF=_n('text')
_rz(z,xSF,'class',181,bCF,eBF,gg)
var oTF=_oz(z,182,bCF,eBF,gg)
_(xSF,oTF)
_(oRF,xSF)
var fUF=_n('text')
_rz(z,fUF,'class',183,bCF,eBF,gg)
var cVF=_oz(z,184,bCF,eBF,gg)
_(fUF,cVF)
_(oRF,fUF)
_(bQF,oRF)
var hWF=_n('view')
_rz(z,hWF,'class',185,bCF,eBF,gg)
var oXF=_oz(z,186,bCF,eBF,gg)
_(hWF,oXF)
_(bQF,hWF)
_(tOF,bQF)
}
else{tOF.wxVkey=2
var cYF=_mz(z,'view',['bindtap',187,'class',1,'data-content',2],[],bCF,eBF,gg)
var oZF=_n('view')
_rz(z,oZF,'class',190,bCF,eBF,gg)
var l1F=_oz(z,191,bCF,eBF,gg)
_(oZF,l1F)
_(cYF,oZF)
_(tOF,cYF)
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,192,bCF,eBF,gg)){ePF.wxVkey=1
var a2F=_mz(z,'view',['bindtap',193,'class',1,'data-content',2,'data-index',3],[],bCF,eBF,gg)
var e4F=_n('text')
_rz(z,e4F,'class',197,bCF,eBF,gg)
var b5F=_oz(z,198,bCF,eBF,gg)
_(e4F,b5F)
_(a2F,e4F)
var o6F=_n('view')
_rz(z,o6F,'class',199,bCF,eBF,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,200,bCF,eBF,gg)){x7F.wxVkey=1
var o8F=_n('text')
var f9F=_oz(z,201,bCF,eBF,gg)
_(o8F,f9F)
_(x7F,o8F)
}
else{x7F.wxVkey=2
var c0F=_n('text')
var hAG=_oz(z,202,bCF,eBF,gg)
_(c0F,hAG)
_(x7F,c0F)
}
x7F.wxXCkey=1
_(a2F,o6F)
var oBG=_mz(z,'svg',['color',203,'icon',1,'size',2],[],bCF,eBF,gg)
_(a2F,oBG)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,206,bCF,eBF,gg)){t3F.wxVkey=1
var cCG=_n('view')
_rz(z,cCG,'class',207,bCF,eBF,gg)
var oDG=_oz(z,208,bCF,eBF,gg)
_(cCG,oDG)
_(t3F,cCG)
}
t3F.wxXCkey=1
_(ePF,a2F)
}
tOF.wxXCkey=1
ePF.wxXCkey=1
ePF.wxXCkey=3
_(cKF,aNF)
_(oFF,cKF)
_(oDF,oFF)
return oDF
}
a0E.wxXCkey=4
_2z(z,156,tAF,e,s,gg,a0E,'item','index','index')
}
var b9B=_v()
_(l5B,b9B)
if(_oz(z,209,e,s,gg)){b9B.wxVkey=1
var lEG=_mz(z,'view',['bindtap',210,'class',1],[],e,s,gg)
var aFG=_n('view')
_rz(z,aFG,'class',212,e,s,gg)
_(lEG,aFG)
var tGG=_n('text')
var eHG=_oz(z,213,e,s,gg)
_(tGG,eHG)
_(lEG,tGG)
var bIG=_mz(z,'svg',['color',214,'icon',1,'size',2],[],e,s,gg)
_(lEG,bIG)
_(b9B,lEG)
}
var o0B=_v()
_(l5B,o0B)
if(_oz(z,217,e,s,gg)){o0B.wxVkey=1
var oJG=_mz(z,'view',['bindtap',218,'class',1,'data-content',2],[],e,s,gg)
var xKG=_n('icon')
_rz(z,xKG,'class',221,e,s,gg)
_(oJG,xKG)
var oLG=_n('text')
_rz(z,oLG,'class',222,e,s,gg)
var fMG=_oz(z,223,e,s,gg)
_(oLG,fMG)
_(oJG,oLG)
_(o0B,oJG)
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
e8B.wxXCkey=3
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
_(r,l5B)
o4B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/contact-info/contact-info.wxml'] = [$gwx24_XC_3, './pages/order/sending/order-home/components/contact-info/contact-info.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/contact-info/contact-info.wxml'] = $gwx24_XC_3( './pages/order/sending/order-home/components/contact-info/contact-info.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order/sending/order-home/components/contact-info/contact-info.wxss'] = setCssToHead([".",[1],"contact-info{background:#fff;border-radius:",[0,26],";margin:",[0,20]," ",[0,20]," 0;overflow:hidden;padding-right:",[0,14],";position:relative}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"new-contact{min-height:unset}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"new-contact .",[1],"address-book{-webkit-align-self:stretch;align-self:stretch;height:auto}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"sender-side .",[1],"user-info .",[1],"content{padding-bottom:0}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"receiver-side .",[1],"user-info .",[1],"content{padding-top:0}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"receiver-side .",[1],"icon.",[1],"icon-receive{top:",[0,4],"}\n.",[1],"contact-info.",[1],"has-idcard-tips .",[1],"receiver-side .",[1],"v-line-mask{top:",[0,24],"}\n.",[1],"contact-info.",[1],"is-ski{padding-top:",[0,40],"}\n.",[1],"contact-info.",[1],"is-ski .",[1],"v-line-box{top:",[0,84],"}\n.",[1],"contact-info.",[1],"is-e-return{padding-right:",[0,12],"}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"v-line-box .",[1],"v-line{z-index:1}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"new-contact{min-height:0}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"sender-side.",[1],"bottom-line{border-bottom:none}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"receiver-side{background-color:#f2f3f8;border-radius:",[0,12],";margin:0 ",[0,0]," ",[0,11]," ",[0,12],";padding-left:",[0,74],"}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"receiver-side .",[1],"user-info .",[1],"content{padding:",[0,29]," ",[0,28]," ",[0,27]," ",[0,0],"}\n.",[1],"contact-info.",[1],"is-e-return .",[1],"contact .",[1],"icon.",[1],"icon-receive{left:",[0,17],"}\n.",[1],"contact-info .",[1],"line{height:",[0,160],";left:50%;overflow:hidden;position:absolute;top:",[0,44],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,4],"}\n.",[1],"contact-info .",[1],"v-line-box{bottom:",[0,104],";box-sizing:border-box;left:",[0,28],";position:absolute;top:",[0,64],";width:",[0,40],"}\n.",[1],"contact-info .",[1],"v-line-box .",[1],"v-line{height:100%;left:",[0,20],";position:absolute;top:0;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,4],"}\n.",[1],"contact-info .",[1],"v-line-mask{background-color:#fff;bottom:",[0,0],";left:",[0,-53],";position:absolute;top:",[0,64],";width:",[0,30],"}\n.",[1],"contact-info.",[1],"fresh{margin-top:",[0,-48],"}\n.",[1],"contact-info.",[1],"fcbox{border-radius:0;margin:0}\n.",[1],"contact-info.",[1],"family-affection{background-image:linear-gradient(180deg,#fff5d6,#fff 58%);padding-top:",[0,52],"}\n.",[1],"contact-info.",[1],"family-affection .",[1],"express-icon{top:",[0,102],"}\n.",[1],"contact-info.",[1],"family-affection .",[1],"v-line-box{top:",[0,116],"}\n.",[1],"contact-info .",[1],"icon-family-affection{height:",[0,52],";left:0;position:absolute;top:0;width:",[0,230],";z-index:2}\n.",[1],"contact-info .",[1],"sender-area{box-sizing:border-box;position:relative}\n.",[1],"contact-info .",[1],"sender-area .",[1],"v-line-reverse{bottom:",[0,-64],";box-sizing:border-box;left:",[0,28],";position:absolute;top:",[0,64],";width:",[0,40],"}\n.",[1],"contact-info .",[1],"sender-area .",[1],"v-line-reverse.",[1],"bottom-shorter{bottom:",[0,-48],"}\n.",[1],"contact-info .",[1],"sender-area .",[1],"v-line-reverse .",[1],"reverse{height:",[0,40],";left:",[0,20],";position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,40],"}\n.",[1],"contact-info .",[1],"contact{box-sizing:border-box;display:-webkit-flex;display:flex;padding-left:",[0,40],";padding-right:",[0,40],"}\n.",[1],"contact-info .",[1],"contact.",[1],"fcbox{height:",[0,150],";margin:0;padding-left:",[0,30],";padding-right:",[0,30],"}\n.",[1],"contact-info .",[1],"contact.",[1],"fcbox .",[1],"icon.",[1],"icon-content{display:block}\n.",[1],"contact-info .",[1],"contact.",[1],"bottom-line{border-bottom:",[0,1]," solid #f3f3f3}\n.",[1],"contact-info .",[1],"contact .",[1],"icon{border-radius:50%;color:#fff;text-align:center}\n.",[1],"contact-info .",[1],"contact .",[1],"icon.",[1],"icon-content{font-size:",[0,20],";height:",[0,40],";line-height:",[0,41],";width:",[0,40],"}\n.",[1],"contact-info .",[1],"contact .",[1],"icon.",[1],"icon-send{background:#000}\n.",[1],"contact-info .",[1],"contact .",[1],"icon.",[1],"icon-receive{background:#ff3a3a}\n.",[1],"contact-info .",[1],"contact .",[1],"icon.",[1],"icon-send.",[1],"fcbox{background-color:#333}\n.",[1],"contact-info .",[1],"contact .",[1],"icon.",[1],"icon-receive.",[1],"fcbox{background:#f4ca12;color:#333}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info{-webkit-flex:1;flex:1}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content{padding:",[0,40]," ",[0,28]," ",[0,40]," ",[0,0],"}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content.",[1],"padding-right-smaller{padding-right:",[0,18],"}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content.",[1],"padding-bottom-smaller{padding-bottom:",[0,24],"}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel{color:#0a0f16;display:-webkit-flex;display:flex;font-size:",[0,32],";font-weight:700;height:",[0,45],";line-height:",[0,45],";overflow:visible;position:relative}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel.",[1],"red{color:#ff3a3a}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel .",[1],"name{color:#0a0f16;display:inline-block;font-weight:700;margin-right:",[0,16],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel .",[1],"name.",[1],"auto-width{max-width:none}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel .",[1],"name.",[1],"gray-contact{color:#999!important}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel .",[1],"tel{color:grey;display:inline-block;font-size:",[0,26],";max-width:",[0,290],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel.",[1],"sf-email .",[1],"name{color:#333;max-width:",[0,280],"}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"name-tel.",[1],"sf-email .",[1],"tel{color:#999}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"address{word-wrap:break-word;-webkit-line-clamp:2;-webkit-box-orient:vertical;color:grey;display:-webkit-box;font-size:",[0,26],";line-height:",[0,36],";margin-top:",[0,6],";overflow:hidden;word-break:break-all}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"address.",[1],"sf-email{color:#999}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"address_tip{color:rgba(10,15,22,.4);font-size:",[0,26],";font-weight:400;margin-top:",[0,6],"}\n.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content .",[1],"address_tip .",[1],"suport_sf_id{color:#0a0f16;font-weight:500}\n.",[1],"contact-info .",[1],"contact .",[1],"receive-above{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;position:relative}\n.",[1],"contact-info .",[1],"contact .",[1],"receive-above .",[1],"icon-receive.",[1],"scanme{left:0;margin:0}\n.",[1],"contact-info .",[1],"contact .",[1],"receive-above .",[1],"user-info.",[1],"scanme{padding-left:",[0,65],"}\n.",[1],"contact-info .",[1],"contact .",[1],"receive-above .",[1],"address-book{-webkit-flex:0.2;flex:0.2;position:relative}\n.",[1],"contact-info .",[1],"contact .",[1],"receive-above .",[1],"arrow{color:#333334;font-size:",[0,20],";position:absolute;right:",[0,20],"}\n.",[1],"contact-info .",[1],"contact .",[1],"address-book{color:#0f1214;font-size:",[0,26],";font-weight:700;height:",[0,140],";padding-left:",[0,10],"}\n.",[1],"contact-info .",[1],"contact .",[1],"address-book .",[1],"address-nav{border-left:",[0,2]," solid #f2f3f4;color:#ff3a3a;font-size:",[0,26],";font-weight:700;line-height:",[0,140],"}\n.",[1],"contact-info .",[1],"new-contact{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin:0 0 0 ",[0,86],";min-height:",[0,167],";padding:0;position:relative}\n.",[1],"contact-info .",[1],"new-contact .",[1],"icon.",[1],"icon-content{left:",[0,-58],";position:absolute;top:",[0,44],"}\n.",[1],"contact-info .",[1],"new-contact .",[1],"address-book{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;padding:0;width:",[0,118],"}\n.",[1],"contact-info .",[1],"new-contact .",[1],"address-book .",[1],"address-nav{border-left:",[0,3]," solid #f2f3f4;color:#0f1214;font-size:",[0,26],";font-weight:700;line-height:",[0,30],";padding-left:",[0,28],";text-align:center}\n.",[1],"contact-info .",[1],"new-contact .",[1],"address-book .",[1],"address-nav.",[1],"pl-10{padding-left:",[0,10],"}\n.",[1],"contact-info .",[1],"express-icon{height:",[0,120],";left:",[0,26],";position:absolute;top:",[0,44],"}\n.",[1],"contact-info .",[1],"express-icon .",[1],"icon-content{border-radius:50%;color:#fff;font-size:",[0,20],";height:",[0,40],";line-height:",[0,41],";text-align:center;width:",[0,40],"}\n.",[1],"contact-info .",[1],"express-icon .",[1],"icon-content.",[1],"icon-send{background:#0f1214}\n.",[1],"contact-info .",[1],"express-icon .",[1],"icon-content.",[1],"icon-receive{background:#ff3a3a;margin-top:",[0,-18],"}\n.",[1],"contact-info .",[1],"change-address{border-left:1px solid #f3f3f3;box-sizing:border-box;color:#666;font-size:",[0,26],";font-weight:400;letter-spacing:0;padding:0 ",[0,32],";text-align:left;width:",[0,118],"}\n.",[1],"contact-info .",[1],"tips{background:rgba(0,0,0,.8);border-radius:",[0,6],";bottom:",[0,-60],";color:#fff;font-size:",[0,22],";font-weight:400;letter-spacing:0;line-height:",[0,34],";padding:",[0,20]," ",[0,24],";position:absolute;z-index:3}\n.",[1],"contact-info .",[1],"tips:after{border:",[0,16]," solid transparent;border-bottom:",[0,20]," solid rgba(0,0,0,.8);content:\x22\x22;height:0;left:",[0,40],";position:absolute;top:",[0,-30],";width:0}\n.",[1],"contact-info .",[1],"address-control-tip{background-color:#fff;border-top:",[0,1]," solid #f3f3f3;color:#f48944;font-size:",[0,26],";margin-left:",[0,35],";margin-top:",[0,-2],";padding:",[0,20]," ",[0,28]," ",[0,16]," 0;position:relative}\n.",[1],"contact-info .",[1],"show-idcard-tips{background:linear-gradient(180deg,#fffbf4,#fdf6e5);border:1px solid #f7ecd4;border-radius:",[0,16],";box-shadow:0 ",[0,4]," ",[0,32]," rgba(0,0,0,.02);box-sizing:border-box;color:#cb7731;font-size:",[0,22],";line-height:",[0,29],";margin:",[0,6]," ",[0,13]," ",[0,24]," ",[0,86],";padding:",[0,12]," ",[0,20],"}\n.",[1],"contact-info .",[1],"ski-slope-btn{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,24],";font-weight:500;height:",[0,56],";padding:0 ",[0,18],";position:absolute;right:",[0,-10],";top:",[0,25],";z-index:1}\n.",[1],"contact-info .",[1],"ski-slope-btn .",[1],"ski-slope-bg{background:linear-gradient(90deg,#456cf6 20.01%,#719cee 99.88%);border-radius:",[0,8],";height:100%;position:absolute;right:0;top:0;-webkit-transform:skew(-10deg);transform:skew(-10deg);width:100%;z-index:-1}\n.",[1],"add-receiver{background:#fff;border-top:",[0,1]," solid #f3f3f3;display:none;height:",[0,78],";line-height:",[0,78],";margin:0 ",[0,20],";position:relative;text-align:center}\n.",[1],"add-receiver.",[1],"scanme{display:block}\n.",[1],"add-receiver .",[1],"add-icon{border:0;height:",[0,16],";margin-right:",[0,10],";position:relative;top:",[0,-2],";width:",[0,16],"}\n.",[1],"add-receiver .",[1],"add-icon::after,.",[1],"add-receiver .",[1],"add-icon::before{background:#666;border-radius:20%;content:\x22\x22;display:block;height:",[0,2],";left:0;position:absolute;top:50%;width:",[0,16],"}\n.",[1],"add-receiver .",[1],"add-icon::before{-webkit-transform:rotate(0);transform:rotate(0)}\n.",[1],"add-receiver .",[1],"add-icon::after{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n.",[1],"add-receiver .",[1],"add-text{color:#666;font-size:",[0,26],"}\n.",[1],"batch-order.",[1],"contact-info{background:#f3f3f3;border-radius:0}\n.",[1],"batch-order.",[1],"contact-info .",[1],"express-icon{display:none}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact{background:#fff;border-radius:",[0,10],";height:auto;margin:0 0 ",[0,20],";min-height:",[0,150],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact.",[1],"scanme{border-radius:",[0,26],";padding-left:",[0,85],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact.",[1],"scanme .",[1],"icon-send{left:",[0,20],";margin:0!important}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact .",[1],"icon-delete{color:#333;font-size:",[0,30],";position:absolute;right:0}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact .",[1],"address-book{border-left:none;position:relative}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact.",[1],"bottom-line .",[1],"address-nav{border-left:1px solid #f3f3f3;padding-left:",[0,28],";position:relative}\n.",[1],"batch-order.",[1],"contact-info .",[1],"contact .",[1],"user-info .",[1],"content{margin-right:0}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver{-webkit-flex-direction:column;flex-direction:column;padding:0 ",[0,30],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver .",[1],"receive-title{border-bottom:1px solid #f2f3f4;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;height:",[0,72],";-webkit-justify-content:center;justify-content:center;line-height:",[0,72],";position:relative}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver .",[1],"receive-title .",[1],"order{color:#333;-webkit-flex:1;flex:1;font-size:",[0,28],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver .",[1],"receive-above,.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver .",[1],"receive-title{width:100%}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact.",[1],"receiver .",[1],"icon.",[1],"icon-content{margin:0 ",[0,30]," ",[0,24]," 0}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"icon.",[1],"icon-content{border-radius:",[0,26],";display:inline-block;font-size:",[0,24],";height:",[0,40],";line-height:",[0,41],";margin:",[0,20]," ",[0,28]," ",[0,20]," ",[0,20],";width:",[0,40],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below{-webkit-align-items:center;align-items:center;background-color:#f6f6f6;border-radius:",[0,16],";display:-webkit-flex;display:flex;font-size:",[0,24],";height:",[0,70],";line-height:",[0,70],";margin-bottom:",[0,30],";padding:0 ",[0,20],";position:relative;white-space:nowrap;width:",[0,556],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below .",[1],"pay{color:#ff3a3a;padding-right:",[0,24],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below .",[1],"product{color:#3f3f3f;overflow:hidden;padding-right:",[0,30],";position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below .",[1],"tag{background-color:rgba(0,0,0,.7);border-radius:",[0,8],";bottom:",[0,-30],";color:#fff;font-size:",[0,22],";height:",[0,44],";line-height:",[0,44],";padding:0 ",[0,15],";position:absolute;right:0;width:",[0,110],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below .",[1],"tag:after,.",[1],"batch-order.",[1],"contact-info .",[1],"new-contact .",[1],"receive-below .",[1],"tag:before{border:",[0,8]," dashed transparent;border-bottom:",[0,8]," solid rgba(0,0,0,.4);bottom:",[0,44],";content:\x22\x22;display:block;font-size:0;line-height:0;position:absolute;right:",[0,25],"}\n.",[1],"batch-order.",[1],"contact-info .",[1],"add-receiver{border-radius:",[0,26],";margin:0}\n.",[1],"batch-order.",[1],"contact-info .",[1],"add-receiver.",[1],"isDisable{background:#e9e9e9}\n.",[1],"ski{padding-top:",[0,220],"}\n.",[1],"ski .",[1],"contact-info{padding-top:",[0,40],"}\n.",[1],"encry-container{width:100%}\n.",[1],"encry-container .",[1],"encry-flex-between{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"encry-container .",[1],"encry-label{color:grey;font-size:",[0,26],"}\n.",[1],"encry-container .",[1],"encry-addr{color:grey;font-size:",[0,26],";padding-top:",[0,5],"}\n.",[1],"encry-container .",[1],"encry-name{color:#0f2124;font-size:",[0,32],";font-weight:700}\n.",[1],"encry-container .",[1],"encry-phone{color:grey;font-size:",[0,26],";padding-left:",[0,16],"}\n.",[1],"e-return-upload{box-sizing:border-box;height:100%;padding:",[0,30]," ",[0,30]," ",[0,30]," ",[0,60],"}\n",],undefined,{path:"./pages/order/sending/order-home/components/contact-info/contact-info.wxss"});
}