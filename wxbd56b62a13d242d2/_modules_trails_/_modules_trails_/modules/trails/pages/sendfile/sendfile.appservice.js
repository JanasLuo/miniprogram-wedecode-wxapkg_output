$gwx17_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_41 || [];
function gz$gwx17_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'wifi']],[[7],[3,'loaded']]])
Z([[2,'!'],[[7],[3,'hasConnected']]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'type']],[1,'transferFile']],[[2,'=='],[[7],[3,'type']],[1,'browseFile']]],[[7],[3,'loaded']]])
Z([3,'container'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hasConnected']]],[[2,'!'],[[7],[3,'hasconnectedSocket']]]])
Z([3,'send'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'start']],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'ready']]],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'ing']]],[[2,'!'],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'browseFile']],[[2,'=='],[[7],[3,'browseFileStatus']],[1,'']]]]])
Z([[2,'||'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'start']],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'ing']]])
Z([[2,'=='],[[7],[3,'sendFileStatus']],[1,'start']])
Z([[2,'=='],[[7],[3,'sendFileStatus']],[1,'ing']])
Z([[2,'!='],[[7],[3,'sendPercent']],[1,0]])
Z([[2,'||'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'success']],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'fail']]])
Z([[2,'=='],[[7],[3,'sendFileStatus']],[1,'success']])
Z([[7],[3,'exceedLimit']])
Z([[2,'=='],[[7],[3,'browseFileStatus']],[1,'end']])
Z([3,'browse-page'])
Z([a,[3,'display: '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'browseFileStatus']],[1,'start']],[[2,'=='],[[7],[3,'browseFileStatus']],[1,'ready']]],[[2,'=='],[[7],[3,'browseFileStatus']],[1,'ing']]],[1,'flex'],[1,'none']]])
Z([3,'rgba(255, 255, 255, 1)'])
Z([1,true])
Z([3,'scrolltolower'])
Z([3,'browse-page-container'])
Z([[7],[3,'scrollintoview']])
Z([3,'true'])
Z([3,'scrollview'])
Z([3,'idx'])
Z([3,'video'])
Z([[7],[3,'videos']])
Z([[2,'&&'],[[6],[[7],[3,'video']],[3,'data']],[[6],[[6],[[7],[3,'video']],[3,'data']],[3,'length']]])
Z([[6],[[7],[3,'video']],[3,'data']])
Z([3,'longpressVideo'])
Z([3,'clickVideo'])
Z([3,'video-item'])
Z([a,[[7],[3,'idx']],[3,'-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'+'],[1,'vlist'],[[6],[[7],[3,'item']],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'sended']])
Z([[7],[3,'selectMode']])
Z([[2,'&&'],[[7],[3,'selectMode']],[[2,'>='],[[6],[[7],[3,'item']],[3,'size']],[[2,'*'],[[2,'*'],[[2,'*'],[1,2],[1,1000]],[1,1000]],[1,1000]]]])
Z([[6],[[7],[3,'item']],[3,'played']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'firstLoad']]],[[2,'!'],[[7],[3,'end']]]])
Z([[2,'&&'],[[7],[3,'firstLoad']],[[2,'!'],[[7],[3,'noVideos']]]])
Z([[7],[3,'noVideos']])
Z([[2,'!'],[[7],[3,'noVideos']]])
Z([a,[3,'browse-page-bottom-cont '],[[2,'?:'],[[7],[3,'selectMode']],[1,''],[1,'noselect']]])
Z(z[36])
Z(z[36])
Z([[7],[3,'showPreview']])
Z([3,'video-play-cont'])
Z([a,z[16][1],z[16][2]])
Z([3,'rgba(0, 0, 0, 1)'])
Z(z[18])
Z([3,'onSwiperChange'])
Z([3,'video-play-center-swiper'])
Z([[7],[3,'currentSwiperIndex']])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[28])
Z([[2,'=='],[[7],[3,'currentSwiperIndex']],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'bindcontrolstoggle'])
Z([3,'bindfullscreenchange'])
Z([3,'bindloadedmetadata'])
Z([3,'bindplay'])
Z([3,'vitem'])
Z([1,90])
Z([[7],[3,'progressGesture']])
Z([3,'nowVideo'])
Z([3,'contain'])
Z([1,false])
Z([a,[3,'http://'],[[2,'?:'],[[2,'&&'],[[7],[3,'useBackupIp']],[[7],[3,'backupSocketIp']]],[[7],[3,'backupSocketIp']],[[7],[3,'socketIp']]],[3,':9998'],[[6],[[7],[3,'item']],[3,'path']]])
Z(z[68])
Z(z[65])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'start']],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'ready']]],[[2,'!='],[[7],[3,'browseFileStatus']],[1,'ing']]])
Z(z[1])
Z([3,'bottom'])
Z(z[8])
Z(z[9])
Z([[2,'&&'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'success']],[[2,'=='],[[7],[3,'type']],[1,'browseFile']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'fail']],[[2,'=='],[[7],[3,'type']],[1,'browseFile']]],[[2,'!'],[[7],[3,'exceedLimit']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'fail']],[[2,'!='],[[7],[3,'type']],[1,'browseFile']]],[[2,'!'],[[7],[3,'exceedLimit']]]])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'sendFileStatus']],[1,'fail']],[[7],[3,'exceedLimit']]],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'browseFile']],[[2,'=='],[[7],[3,'browseFileStatus']],[1,'end']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_41=true;
var x=['./modules/trails/pages/sendfile/sendfile.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_41_1()
var ePM=_v()
_(r,ePM)
if(_oz(z,0,e,s,gg)){ePM.wxVkey=1
var oRM=_v()
_(ePM,oRM)
if(_oz(z,1,e,s,gg)){oRM.wxVkey=1
}
oRM.wxXCkey=1
}
var bQM=_v()
_(r,bQM)
if(_oz(z,2,e,s,gg)){bQM.wxVkey=1
var xSM=_n('view')
_rz(z,xSM,'class',3,e,s,gg)
var oTM=_v()
_(xSM,oTM)
if(_oz(z,4,e,s,gg)){oTM.wxVkey=1
}
else{oTM.wxVkey=2
var cVM=_n('view')
_rz(z,cVM,'class',5,e,s,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,6,e,s,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,7,e,s,gg)){oXM.wxVkey=1
var oZM=_v()
_(oXM,oZM)
if(_oz(z,8,e,s,gg)){oZM.wxVkey=1
}
var l1M=_v()
_(oXM,l1M)
if(_oz(z,9,e,s,gg)){l1M.wxVkey=1
var a2M=_v()
_(l1M,a2M)
if(_oz(z,10,e,s,gg)){a2M.wxVkey=1
}
a2M.wxXCkey=1
}
oZM.wxXCkey=1
l1M.wxXCkey=1
}
else if(_oz(z,11,e,s,gg)){oXM.wxVkey=2
var t3M=_v()
_(oXM,t3M)
if(_oz(z,12,e,s,gg)){t3M.wxVkey=1
}
else{t3M.wxVkey=2
var e4M=_v()
_(t3M,e4M)
if(_oz(z,13,e,s,gg)){e4M.wxVkey=1
}
e4M.wxXCkey=1
}
t3M.wxXCkey=1
}
else if(_oz(z,14,e,s,gg)){oXM.wxVkey=3
}
var b5M=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var x7M=_mz(z,'tms-navbar',['backgroundColor',17,'customTitle',1],[],e,s,gg)
_(b5M,x7M)
var o8M=_mz(z,'scroll-view',['bind:scrolltolower',19,'class',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var hAN=_n('view')
_rz(z,hAN,'id',23,e,s,gg)
var cCN=_v()
_(hAN,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_v()
_(tGN,bIN)
if(_oz(z,27,aFN,lEN,gg)){bIN.wxVkey=1
}
var oJN=_v()
_(tGN,oJN)
var xKN=function(fMN,oLN,cNN,gg){
var oPN=_mz(z,'view',['catch:longpress',29,'catch:tap',1,'class',2,'data-index',3,'data-itemid',4,'id',5],[],fMN,oLN,gg)
var cQN=_v()
_(oPN,cQN)
if(_oz(z,35,fMN,oLN,gg)){cQN.wxVkey=1
}
var oRN=_v()
_(oPN,oRN)
if(_oz(z,36,fMN,oLN,gg)){oRN.wxVkey=1
}
var lSN=_v()
_(oPN,lSN)
if(_oz(z,37,fMN,oLN,gg)){lSN.wxVkey=1
}
var aTN=_v()
_(oPN,aTN)
if(_oz(z,38,fMN,oLN,gg)){aTN.wxVkey=1
}
cQN.wxXCkey=1
oRN.wxXCkey=1
lSN.wxXCkey=1
aTN.wxXCkey=1
_(cNN,oPN)
return cNN
}
oJN.wxXCkey=2
_2z(z,28,xKN,aFN,lEN,gg,oJN,'item','index','')
bIN.wxXCkey=1
return tGN
}
cCN.wxXCkey=2
_2z(z,26,oDN,e,s,gg,cCN,'video','idx','')
var oBN=_v()
_(hAN,oBN)
if(_oz(z,39,e,s,gg)){oBN.wxVkey=1
}
oBN.wxXCkey=1
_(o8M,hAN)
var f9M=_v()
_(o8M,f9M)
if(_oz(z,40,e,s,gg)){f9M.wxVkey=1
}
var c0M=_v()
_(o8M,c0M)
if(_oz(z,41,e,s,gg)){c0M.wxVkey=1
}
f9M.wxXCkey=1
c0M.wxXCkey=1
_(b5M,o8M)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,42,e,s,gg)){o6M.wxVkey=1
var tUN=_n('view')
_rz(z,tUN,'class',43,e,s,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,44,e,s,gg)){eVN.wxVkey=1
}
var bWN=_v()
_(tUN,bWN)
if(_oz(z,45,e,s,gg)){bWN.wxVkey=1
}
eVN.wxXCkey=1
bWN.wxXCkey=1
_(o6M,tUN)
}
o6M.wxXCkey=1
_(cVM,b5M)
var cYM=_v()
_(cVM,cYM)
if(_oz(z,46,e,s,gg)){cYM.wxVkey=1
var oXN=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
var xYN=_mz(z,'tms-navbar',['backgroundColor',49,'customTitle',1],[],e,s,gg)
_(oXN,xYN)
var oZN=_mz(z,'swiper',['bindanimationfinish',51,'class',1,'current',2],[],e,s,gg)
var f1N=_v()
_(oZN,f1N)
var c2N=function(o4N,h3N,c5N,gg){
var l7N=_v()
_(c5N,l7N)
var a8N=function(e0N,t9N,bAO,gg){
var xCO=_v()
_(bAO,xCO)
if(_oz(z,58,e0N,t9N,gg)){xCO.wxVkey=1
var oDO=_mz(z,'video',['autoplay',-1,'controls',-1,'showCenterPlayBtn',-1,'showPlayBtn',-1,'bindcontrolstoggle',59,'bindfullscreenchange',1,'bindloadedmetadata',2,'bindplay',3,'class',4,'direction',5,'enableProgressGesture',6,'id',7,'objectFit',8,'showBottomProgress',9,'src',10,'vslideGestureInFullscreen',11],[],e0N,t9N,gg)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,71,e0N,t9N,gg)){fEO.wxVkey=1
}
fEO.wxXCkey=1
_(xCO,oDO)
}
xCO.wxXCkey=1
return bAO
}
l7N.wxXCkey=2
_2z(z,57,a8N,o4N,h3N,gg,l7N,'item','index','')
return c5N
}
f1N.wxXCkey=2
_2z(z,56,c2N,e,s,gg,f1N,'video','idx','')
_(oXN,oZN)
_(cYM,oXN)
}
hWM.wxXCkey=1
oXM.wxXCkey=1
cYM.wxXCkey=1
cYM.wxXCkey=3
_(oTM,cVM)
}
var fUM=_v()
_(xSM,fUM)
if(_oz(z,72,e,s,gg)){fUM.wxVkey=1
var cFO=_v()
_(fUM,cFO)
if(_oz(z,73,e,s,gg)){cFO.wxVkey=1
}
else{cFO.wxVkey=2
var hGO=_n('view')
_rz(z,hGO,'class',74,e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,75,e,s,gg)){oHO.wxVkey=1
}
var cIO=_v()
_(hGO,cIO)
if(_oz(z,76,e,s,gg)){cIO.wxVkey=1
}
var oJO=_v()
_(hGO,oJO)
if(_oz(z,77,e,s,gg)){oJO.wxVkey=1
}
var lKO=_v()
_(hGO,lKO)
if(_oz(z,78,e,s,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(hGO,aLO)
if(_oz(z,79,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(hGO,tMO)
if(_oz(z,80,e,s,gg)){tMO.wxVkey=1
}
oHO.wxXCkey=1
cIO.wxXCkey=1
oJO.wxXCkey=1
lKO.wxXCkey=1
aLO.wxXCkey=1
tMO.wxXCkey=1
_(cFO,hGO)
}
cFO.wxXCkey=1
}
oTM.wxXCkey=1
oTM.wxXCkey=3
fUM.wxXCkey=1
_(bQM,xSM)
}
ePM.wxXCkey=1
bQM.wxXCkey=1
bQM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_41";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/sendfile/sendfile.wxml'] = [$gwx17_XC_41, './modules/trails/pages/sendfile/sendfile.wxml'];else __wxAppCode__['modules/trails/pages/sendfile/sendfile.wxml'] = $gwx17_XC_41( './modules/trails/pages/sendfile/sendfile.wxml' );
	;__wxRoute = "modules/trails/pages/sendfile/sendfile";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/sendfile/sendfile.js";define("modules/trails/pages/sendfile/sendfile.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/defineProperty");var s,o,c=getApp(),d=c.tms.getLogManager(),r=c.tms.getReporter(),l="",h="",u=!1,f=!1,g="",p="",S="",w=[],m=[],k=!1,v=!1,b=[],y=!1,C={};Page({data:{loaded:!1,connectStatus:"待连接",wifiName:"",wifiPwd:"",deviceName:"",hasInitWifi:!1,hasConnected:!1,hasconnectedSocket:!0,showConnectBtn:!1,connecting:!1,socketIp:"",socketPort:"",type:"",hasConnectWifi:!1,hasConnectSocket:!1,hasConnectSocketSuccess:!0,startSendFile:!1,fileInfo:[],sendfileing:!1,saveFile:[],sendPercent:0,sendFileSize:0,sendFileNum:0,sendFileStatus:"",sendFileIndex:0,sendSudu:"",successNum:0,failNum:0,successSize:0,localIp:"",exceedLimit:!1,browseFileStatus:"",selectMode:!1,page:0,page2:0,pageSize:27,pageSize2:27,curVideoPage:0,end:!1,loadingVideo:!1,videos:[],firstLoad:!0,showPreview:!1,currentSwiperIndex:0,previewDate:"",previewSize:0,allVideoNum:0,scrollintoview:"",canPlayVideo:!1,progressGesture:!1,controlsShow:!1,socketConnectCb:!1,backupSocketIp:"",useBackupIp:!1,shouldTryBackupIp:!0,noVideos:!1,from:"",loadingNextPage:!1,retryconnectWifi:3,retryconnectSocket:3},onLoad:function(e){var t=this;u=!1,y=!1,wx.getStorage({key:"SendedArr",success:function(e){e.data&&(b=JSON.parse(e.data))}}),d.log("entryoptions",JSON.stringify(e));var a=e.wifiname,n=e.wifipwd,i=e.socketIp,s=e.socketPort,o=e.type,c=e.deviceName,l=e.from,h=i.split(",");this.setData({wifiName:a,wifiPwd:n,socketIp:h[0],backupSocketIp:h[1]||"",socketPort:s,type:o,deviceName:c,from:l||""},(function(){t.data.socketIp&&t.data.socketPort&&t.initSocket(),r.report2("sendfile_onload",{from:t.data.from,type:t.data.type})}))},onHide:function(e){},onUnload:function(){this.tcp&&(d.log("this.tcp.close3"),this.tcp.close(),this.tcp.offMessage(this.handleSocketMsg),this.tcp.offConnect(this.handleSocketConnected),this.tcp.offClose(this.handleSocketClose),this.tcp.offError(this.handleSocketError)),clearTimeout(s),wx.stopWifi({success:function(e){d.log(e.errMsg)}})},initWifi:function(){var e=this;wx.startWifi({success:function(t){d.log("startWifi",t),wx.onWifiConnected((function(t){if(d.log("wx.onWifiConnected res=>",t),t.wifi&&t.wifi.SSID===e.data.wifiName)clearTimeout(s),setTimeout((function(){d.log("wx.onWifiConnected1"),e.data.connecting?e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",connecting:!1,showConnectBtn:!1,hasConnectWifi:!0}):e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",showConnectBtn:!1,hasConnectWifi:!0}),d.log("wx.onWifiConnected2",e.data.hasConnectSocket),e.data.socketIp&&e.data.socketPort&&e.tcp&&!e.data.hasConnectSocket&&(e.setData({hasConnectSocket:!0}),e.connectTcp())}),3e3);else{var a=e.data.showConnectBtn;e.data.hasConnected&&(a=!0),e.setData({hasConnectWifi:!1,showConnectBtn:a,connectStatus:e.data.connecting?"连接中":"待连接"})}})),wx.getConnectedWifi({success:function(t){d.log("getConnectedWifi res=>",t),t.wifi&&t.wifi.SSID===e.data.wifiName?(d.log("已经连接"),e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",hasConnectWifi:!0}),e.data.socketIp&&e.data.socketPort&&e.tcp&&!e.data.hasConnectSocket?(e.setData({hasConnectSocket:!0}),e.connectTcp()):e.setData({loaded:!0})):e.setData({loaded:!0})},fail:function(t){if(d.log("getConnectedWifi err",t),!o){var a=wx.getSystemInfoSync().platform;o=a}"ios"==o||e.handleErrorMsg(t,!1),e.setData({loaded:!0})}})},fail:function(t){d.log("startWifi err",t),e.setData({loaded:!0})}})},connectWifi:function(){var e=this;this.data.connecting||(this.setData({connecting:!0,connectStatus:"连接中"}),wx.connectWifi({SSID:this.data.wifiName,password:this.data.wifiPwd,success:function(t){d.log("connectWifi",t),clearTimeout(s),s=setTimeout((function(){wx.getConnectedWifi({success:function(t){d.log("getConnectedWifi res=>",t),t.wifi&&t.wifi.SSID===e.data.wifiName?(e.data.connecting?e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",connecting:!1,showConnectBtn:!1,hasConnectWifi:!0}):e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",showConnectBtn:!1,hasConnectWifi:!0}),e.data.socketIp&&e.data.socketPort&&e.tcp&&!e.data.hasConnectSocket&&(e.setData({hasConnectSocket:!0}),e.connectTcp())):e.setData({hasConnectWifi:!1,showConnectBtn:!0,connecting:!1,connectStatus:"待连接"})},fail:function(t){d.log("getConnectedWifi err",t),e.setData({showConnectBtn:!0,connecting:!1,connectStatus:"待连接"})}})}),1e4)},fail:function(t){d.log("connectWifi err",t),u=!0,e.handleErrorMsg(t,!0),e.setData({showConnectBtn:!0,connecting:!1,connectStatus:"待连接"})}}))},connectWifiWithMaunal:function(){var e=this;this.setData({connecting:!0,connectStatus:"连接中"}),wx.connectWifi({SSID:this.data.wifiName,password:this.data.wifiPwd,maunal:!0,success:function(t){d.log("connectWifiWithMaunal",t),clearTimeout(s),s=setTimeout((function(){wx.getConnectedWifi({success:function(t){d.log("getConnectedWifi res=>",t),t.wifi&&t.wifi.SSID===e.data.wifiName?(e.data.connecting?e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",connecting:!1,showConnectBtn:!1,hasConnectWifi:!0}):e.setData({hasConnected:!!e.data.hasConnected,connectStatus:"已连接",showConnectBtn:!1,hasConnectWifi:!0}),e.data.socketIp&&e.data.socketPort&&e.tcp&&!e.data.hasConnectSocket&&(e.setData({hasConnectSocket:!0}),e.connectTcp())):e.setData({hasConnectWifi:!1,showConnectBtn:!0,connecting:!1,connectStatus:"待连接"})},fail:function(t){d.log("getConnectedWifi err",t),e.setData({showConnectBtn:!0,connecting:!1,connectStatus:"待连接"})}})}),1e4)},fail:function(e){d.log("connectWifiWithMaunal err",e)}})},handleErrorMsg:function(e,t){var a=e.errMsg;switch(e.errCode){case 12e3:a="请重新连接";break;case 12001:a="当前系统不支持相关能力";break;case 12002:a="Wi-Fi 密码错误";break;case 12003:case 12004:a="请重新连接";break;case 12005:a="打开手机 Wi-Fi 开关";break;case 12006:a="手机未打开GPS/位置信息开关";break;case 12007:a="用户拒绝授权链接 Wi-Fi";break;case 12008:a="无效SSID";break;case 12009:a="系统运营商配置拒绝连接 Wi-Fi";break;case 12010:a="请重新打开手机 Wi-Fi 开关";break;case 12011:a="应用在后台无法配置 Wi-Fi"}a="连接失败，请尝试手动连接",12005===e.errCode?u?this.connectWifiWithMaunal():t&&wx.showToast({icon:"none",title:a}):(t&&wx.showToast({icon:"none",title:a}),this.setData({showConnectBtn:!0}))},initSocket:function(){this.tcp=wx.createTCPSocket(),this.tcp.onConnect(this.handleSocketConnected),this.tcp.onMessage(this.handleSocketMsg),this.tcp.onClose(this.handleSocketClose),this.tcp.onError(this.handleSocketError),d.log("initSocket",this.data.hasConnectWifi,this.data.hasConnectSocket),this.data.hasConnectSocket||(this.setData({hasConnectSocket:!0}),this.connectTcp())},connectTcp:function(){d.log("connectTcp",this.tcp,this.data.useBackupIp,this.data.socketIp,this.data.backupSocketIp,this.data.socketPort),this.setData({loaded:!0}),this.tcp.connect({address:this.data.useBackupIp?this.data.backupSocketIp:this.data.socketIp,port:this.data.socketPort}),wx.getLocalIPAddress({success:function(e){d.log("getLocalIPAddress",e)}})},handleSocketClose:function(e){var t=this;if(d.log("handleSocketClose",e),this.data.socketConnectCb&&!this.data.hasInitWifi)return this.setData({socketConnectCb:!1}),void(this.data.shouldTryBackupIp&&this.data.backupSocketIp&&!this.data.useBackupIp?this.setData({useBackupIp:!0},(function(){t.connectTcp()})):(this.setData({useBackupIp:!1,hasInitWifi:!0,hasConnectSocket:!1}),this.initWifi()));if(this.data.socketConnectCb&&this.data.shouldTryBackupIp)return this.setData({socketConnectCb:!1}),void(this.data.backupSocketIp&&!this.data.useBackupIp&&this.setData({useBackupIp:!0},(function(){t.connectTcp()})));if(this.data.socketConnectCb){if("browseFile"==this.data.type)return y=!1,this.data.fileInfo&&this.data.fileInfo[this.data.sendFileIndex]&&this.data.fileInfo[this.data.sendFileIndex].downloadTask.abort(),void this.setData({browseFileStatus:"end",sendFileStatus:"",hasConnectSocket:!1,hasConnectSocketSuccess:!1});if("transferFile"==this.data.type){this.setData({hasConnectSocket:!1,hasConnectSocketSuccess:!1}),this.handleComplete();try{this.data.fileInfo[this.data.sendFileIndex].downloadTask.abort()}catch(e){}}}},handleSocketError:function(e){var t=this;if(d.log("handleSocketError",e,e.errCode),!this.data.socketConnectCb&&-1!=e.errMsg.indexOf("operate sock fail can't find tcp client"))return d.log("operate sock fail can't find tcp client"),this.setData({hasConnectSocket:!1}),void this.initSocket();if(this.data.hasInitWifi)if(this.data.shouldTryBackupIp)if(this.data.socketConnectCb)this.setData({socketConnectCb:!1}),d.log("this.tcp.close2"),this.tcp.close();else if(this.data.backupSocketIp&&!this.data.useBackupIp)this.setData({useBackupIp:!0},(function(){t.connectTcp()}));else{if(!this.data.socketConnectCb&&-2==e.errCode&&this.data.retryconnectWifi>0)return d.log("res.errCode -2"),void setTimeout((function(){t.setData({retryconnectWifi:t.data.retryconnectWifi-1,useBackupIp:!1},(function(){t.connectTcp()}))}),5e3);if(!this.data.socketConnectCb&&this.data.retryconnectSocket>0)return d.log("retryconnectSocketretryconnectSocket2"),void this.setData({retryconnectSocket:this.data.retryconnectSocket-1,hasConnectSocket:!1,useBackupIp:!1})}else{if(d.log("handleSocketRetry",this.data.socketConnectCb,e.errCode,this.data.retryconnectWifi,this.data.retryconnectSocket),"browseFile"==this.data.type)return y=!1,this.data.fileInfo&&this.data.fileInfo[this.data.sendFileIndex]&&this.data.fileInfo[this.data.sendFileIndex].downloadTask.abort(),void this.setData({browseFileStatus:"end",sendFileStatus:"",hasConnectSocket:!1,hasConnectSocketSuccess:!1});if("transferFile"==this.data.type){this.setData({hasConnectSocket:!1,hasConnectSocketSuccess:!1}),this.handleComplete();try{this.data.fileInfo[this.data.sendFileIndex].downloadTask.abort()}catch(e){}}}else this.data.socketConnectCb?(d.log("this.tcp.close1"),this.tcp.close()):this.data.shouldTryBackupIp&&this.data.backupSocketIp&&!this.data.useBackupIp?this.setData({useBackupIp:!0},(function(){t.connectTcp()})):(this.setData({useBackupIp:!1,hasInitWifi:!0,hasConnectSocket:!1}),this.initWifi())},handleSocketConnected:function(e){d.log("handleSocketConnected",e),this.setData({socketConnectCb:!0});var t=e.localInfo,a=e.remoteInfo;a.address&&a.family&&a.port&&this.setData({hasInitWifi:!0,loaded:!0,hasConnected:!0,hasConnectWifi:!0,localIp:t.address,hasconnectedSocket:!0,hasConnectSocketSuccess:!0,shouldTryBackupIp:!1})},arrayBufferToString:function(e){var t=new Uint8Array(e).reduce((function(e,t){return e+String.fromCharCode.apply(null,[t])}),"");return decodeURIComponent(t)},handleSocketMsg:function(e){var t=this;d.log("handleSocketMsg");var s=e.message;if(this.data.fileInfo&&this.data.fileInfo[this.data.sendFileIndex]&&this.data.fileInfo[this.data.sendFileIndex].id&&"start"==this.data.fileInfo[this.data.sendFileIndex].status){if((l=""==l?s:this.mergeArrayBuffers(l,s)).byteLength==this.data.fileInfo[this.data.sendFileIndex].thumbUrlLength){this.arrayBufferToString(l);this.setData(i(i({},"fileInfo[".concat(this.data.sendFileIndex,"].status"),"ready"),"fileInfo[".concat(this.data.sendFileIndex,"].thumbUrl"),"http://".concat(this.data.useBackupIp&&this.data.backupSocketIp?this.data.backupSocketIp:this.data.socketIp,":9998/getVideosThumbnail?path=").concat(this.data.fileInfo[this.data.sendFileIndex].path)),(function(){t.sendStringToSocket({type:"sendThumbUrl",msg:t.data.sendFileIndex}),t.data.sendFileIndex>0&&t.downFile()}))}}else if("ready"!=this.data.browseFileStatus)if(k&&m.length&&"ing"==m[0].status){if((l=""==l?s:this.mergeArrayBuffers(l,s)).byteLength==m[0].thumbUrlLength){var o=this.arrayBufferToString(l);if(m[0].resolve({data:o}),m.shift(),m.length>0){var c=m[0];this.sendStringToSocket({type:"cangetthumbUrl",msg:{id:c.id,index1:c.index1,index2:c.index2}})}else k=!1,this.sendStringToSocket({type:v?"waitsendthumbUrl":"successgetthumbUrl",msg:""})}}else try{var r=this.arrayBufferToString(s);d.log("handleSocketMsg str",r);var h=r=JSON.parse(r),u=h.type,f=h.msg;if("sendfilestart"==u)wx.getSystemInfo({success:function(e){t.sendStringToSocket({type:"cansendfile",msg:{ip:t.data.localIp,name:e.brand}})}}),"transferFile"==this.data.type&&this.setData({startSendFile:!0,sendFileStatus:"start",sendFileNum:f.num,sendFileSize:f.length,sendFileIndex:0,fileInfo:[]});else if("browsefilestart"==u)wx.getSystemInfo({success:function(e){t.sendStringToSocket({type:"canbrowsefile",msg:{ip:t.data.localIp,name:e.brand}})}}),"browseFile"==this.data.type&&this.setData({startSendFile:!0,browseFileStatus:"start"});else if("browsefileready"==u)this.setData({browseFileStatus:"ready"},(function(){p=f.videolength,S="",w=[],m=[],k=!1,t.sendStringToSocket({type:"readybrowsefile",msg:""})}));else if("readysendfile"==u)try{this.data.fileInfo.push({id:f.id,path:decodeURIComponent(f.path),size:f.size,name:decodeURIComponent(f.name),thumbUrlLength:f.thumbUrlLength,status:"start"}),this.setData({sendFileIndex:f.index,fileInfo:this.data.fileInfo},(function(){l="",t.sendStringToSocket({type:"readysendfile",msg:t.data.sendFileIndex})}))}catch(e){d.log("readysendfilereadysendfile",e)}else if("readygetthumbUrl"==u){var b=m[0];b.status="ing",b.thumbUrlLength=f.thumbUrlLength,l="",this.sendStringToSocket({type:"readygetthumbUrl",msg:{id:b.id,index1:b.index1,index2:b.index2}})}else if("asksendthumbUrl"==u||"asksendthumbUrl2"==u)if(k&&m.length){var y=m[0];this.sendStringToSocket({type:"cangetthumbUrl",msg:{id:y.id,index1:y.index1,index2:y.index2}})}else this.sendStringToSocket({type:this.data.end?"heartbeat":"asksendthumbUrl"==u?"waitsendthumbUrl":"waitsendthumbUrl2",msg:""});else if("heartbeat"==u)this.sendStringToSocket({type:"heartbeat",msg:""});else if("sendfileing"==u)this.downFile();else if("sendfilesuccess"==u){var x=this.data.fileInfo[this.data.sendFileIndex].status;"success"==x||"fail"==x?(this.sendStringToSocket({type:"sendfilesuccess",msg:x}),this.data.sendFileIndex==this.data.sendFileNum-1&&this.handleComplete()):(this.setData(i({},"fileInfo[".concat(this.data.sendFileIndex,"].status"),"wait")),g=setTimeout((function(){t.sendStringToSocket({type:"sendfilesuccess",msg:"wait"})}),5e3))}}catch(e){}else if((S=""==S?s:this.mergeArrayBuffers(S,s)).byteLength>=p){var I=this.arrayBufferToString(S);w=JSON.parse(I),this.setData({browseFileStatus:"ing"},n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.sendStringToSocket({type:"getVideolist",msg:""}),t.genVideos(),C={},v=!0,t.setData({loadingNextPage:!0}),t.initPage();case 6:case"end":return e.stop()}}),e)}))))}},downFile:function(){var e=this,t=(wx.getFileSystemManager(),this.data.fileInfo[this.data.sendFileIndex]),a=t.name,n=t.size,i=6e4*Math.ceil(n/3e8)||6e4,s=this.isImage(a),o="http://".concat(this.data.useBackupIp?this.data.backupSocketIp:this.data.socketIp,":9999").concat(t.path);d.log("downLoadPath",o);var c=this;h=(new Date).getTime(),f=!1,t.downloadTask=wx.downloadFile({url:o,timeout:i,success:function(e){d.log("downloadFile success",e),c.saveToAlbum(s,e.tempFilePath)},fail:function(e){d.log("downloadFile fail",e),c.successCb("fail"),600003==e.errno?c.stopSend():(603300==e.errno||603302==e.errno||f&&603301==e.errno)&&c.setData({exceedLimit:!0})}}),t.downloadTask.onProgressUpdate((function(t){f=!0;var a=((new Date).getTime()-h)/1e3,n=(t.totalBytesWritten/1e6/a).toFixed(0)+"MB/S";e.setData({sendPercent:t.progress,sendSudu:n})}))},saveToAlbum:function(e,t,a){var n=this;e?wx.saveImageToPhotosAlbum({filePath:t,success:function(){d.log("图片已保存到相册"),n.successCb("success"),a&&a()},fail:function(e){d.log("保存图片失败：",e),n.successCb("fail"),a&&a()}}):wx.saveVideoToPhotosAlbum({filePath:t,success:function(){d.log("视频已保存到相册"),n.successCb("success"),a&&a()},fail:function(e){d.log("保存视频失败：",e),n.successCb("fail"),a&&a()}})},successCb:function(e){var t=this;"browseFile"==this.data.type?(this.setData(i({sendfileing:!1},"fileInfo[".concat(this.data.sendFileIndex,"].status"),e)),y&&this.data.sendFileIndex<this.data.sendFileNum-1?this.setData({sendFileIndex:this.data.sendFileIndex+1},(function(){t.downFile()})):(y=!1,this.handleComplete())):("wait"==this.data.fileInfo[this.data.sendFileIndex].status&&(clearTimeout(g),this.sendStringToSocket({type:"sendfilesuccess",msg:e})),this.setData(i({sendfileing:!1},"fileInfo[".concat(this.data.sendFileIndex,"].status"),e)),this.data.sendFileIndex==this.data.sendFileNum-1&&this.handleComplete())},handleComplete:function(){var e=this;d.log("handleCompletehandleComplete");var t,a=!0,n=[],s=0,o=0;this.data.fileInfo.forEach((function(e){"success"==e.status&&(n.push(e.id),s++,o+=e.size)})),s!=this.data.sendFileNum&&(a=!1),t=this.data.sendFileNum-s,"success"!=this.data.sendFileStatus&&"fail"!=this.data.sendFileStatus&&r.report2("sendfile_export_status",{from:this.data.from,successNum:s,failNum:t,successSize:o,failSize:this.data.sendFileSize-o}),this.setData({successNum:s,failNum:t,successSize:o,sendFileStatus:a?"success":"fail"}),"browseFile"==this.data.type&&("end"==this.data.browseFileStatus&&this.setData({sendFileStatus:""}),b=b.concat(n),wx.setStorage({key:"SendedArr",data:JSON.stringify(b),success:function(){}}),this.data.videos.forEach((function(t,a){t.data.forEach((function(t,s){-1!=n.indexOf(t.id)&&e.setData(i(i({},"videos[".concat(a,"].data[").concat(s,"].sended"),!0),"videos[".concat(a,"].data[").concat(s,"].selected"),!1))}))})))},backBrowseSuccess:function(){for(var e=this,t=0;t<this.data.videos.length;t++)for(var a=0;a<this.data.videos[t].data.length;a++)this.data.videos[t].data[a].selected&&this.setData(i({},"videos[".concat(t,"].data[").concat(a,"].selected"),!1));this.setData({browseFileStatus:"ing",sendFileStatus:"",selectMode:!1},(function(){e.data.showPreview&&wx.createVideoContext("nowVideo").play()}))},backBrowsefail:function(){var e=this;this.setData({sendFileNum:this.data.sendFileNum-this.data.successNum,sendFileSize:this.data.sendFileSize-this.data.successSize,browseFileStatus:"ing",sendFileStatus:""},(function(){e.data.showPreview&&wx.createVideoContext("nowVideo").play()}))},retry:function(){var e=this;wx.scanCode({scanType:"qrCode",success:function(t){d.log("scanCode",t),e.setData({exceedLimit:!1}),wx.reLaunch({url:"/".concat(t.path),success:function(e){d.log("reLaunch success",e)},fail:function(e){d.log("reLaunch fail",e)}})}})},stopSend:function(){this.data.fileInfo[this.data.sendFileIndex].downloadTask.abort(),"browseFile"==this.data.type?(y=!1,this.handleComplete()):this.tcp.close()},saveFile:function(){var e=wx.getFileSystemManager(),t=this.data.fileInfo[0].name,a=this.isImage(t),n="".concat(wx.env.USER_DATA_PATH,"/handcart"),i="".concat(n,"/").concat(t),s=this;try{var o=e.accessSync(n);d.log("accessSync",o);var c=e.rmdirSync(n,!0);d.log("rmdirSync",c)}catch(e){d.log("rmdirSync",e)}try{e.mkdirSync(n,!0)}catch(e){d.log("mkdirSync",e)}d.log("writeFilewriteFile"),e.writeFile({filePath:i,data:l,encoding:"binary",success:function(){a?wx.saveImageToPhotosAlbum({filePath:i,success:function(){d.log("图片已保存到相册"),s.setData({sendfileing:!1,saveFile:s.data.saveFile.concat("已保存图片: "+t+"到相册")}),l=""},fail:function(e){d.log("保存图片失败：",e)}}):wx.saveVideoToPhotosAlbum({filePath:i,success:function(){d.log("视频已保存到相册"),s.setData({sendfileing:!1,saveFile:s.data.saveFile.concat("已保存视频: "+t+"到相册")}),l=""},fail:function(e){d.log("保存视频失败：",e)}})},fail:function(e){d.log("writeFilewriteFile fail",e)}})},isImage:function(e){return/\.(jpe?g|png|gif|webp)$/i.test(e)},sliceArrayBuffer:function(e,t,a){var n=new Uint8Array(e),i=new ArrayBuffer(a-t);return new Uint8Array(i).set(n.subarray(t,a)),i},mergeArrayBuffers:function(e,t){var a=new ArrayBuffer(e.byteLength+t.byteLength),n=new Uint8Array(a),i=new Uint8Array(e),s=new Uint8Array(t);return n.set(i),n.set(s,e.byteLength),a},beginReceiveFile:function(e){var t=this;wx.getSetting({success:function(e){d.log("getSettinggetSetting",e,0==e.authSetting["scope.writePhotosAlbum"],null==e.authSetting["scope.writePhotosAlbum"]),null==e.authSetting["scope.writePhotosAlbum"]?wx.authorize({scope:"scope.writePhotosAlbum",success:function(){d.log("scope.writePhotosAlbum success"),t.setData({sendFileStatus:"ing",sendPercent:0,sendfileing:!0}),"browseFile"==t.data.type&&t.setData({browseFileStatus:"send"}),t.downFile()},fail:function(e){d.log("授权失败：",e)}}):0==e.authSetting["scope.writePhotosAlbum"]?wx.openSetting({success:function(e){d.log("openSetting",e.authSetting),1==e.authSetting["scope.writePhotosAlbum"]&&(t.setData({sendFileStatus:"ing",sendPercent:0,sendfileing:!0}),"browseFile"==t.data.type&&t.setData({browseFileStatus:"send"}),t.downFile())}}):(t.setData({sendFileStatus:"ing",sendPercent:0,sendfileing:!0}),"browseFile"==t.data.type&&t.setData({browseFileStatus:"send"}),t.downFile())}})},exitMini:function(){wx.exitMiniProgram()},copyPwd:function(){wx.setClipboardData({data:this.data.wifiPwd,success:function(e){wx.showToast({icon:"none",title:"密码已复制"})}})},sendStringToSocket:function(e){d.log("sendStringToSocket",e),this.tcp.write(JSON.stringify(e))},forMatTime:function(e){var t=new Date,a=new Date(1e3*e),n=a.getFullYear(),i=a.getMonth()+1,s=a.getDate(),o=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"][a.getDay()],c=t.toDateString()===a.toDateString(),d=new Date(t.getFullYear(),t.getMonth(),t.getDate()-1).toDateString()===a.toDateString();return c?"今天":d?"昨天":n===t.getFullYear()?"".concat(i,"月").concat(s,"日 ").concat(o):"".concat(n,"年").concat(i,"月").concat(s,"日")},genVideos:function(){var e=this;w.sort((function(e,t){return t.date-e.date}));var t=[],a=0;w.forEach((function(n){if(n.size>0){n.index=a++,n.name=decodeURIComponent(n.name),n.path=decodeURIComponent(n.path);var i=e.forMatTime(n.date),s=t[t.length-1];n.selected=!1,n.played=!1,-1!=b.indexOf(n.id)?n.sended=!0:n.sended=!1,s&&s.formatDate==i?s.data.push(n):t.push({formatDate:i,data:[n]})}})),w=t,this.setData({allVideoNum:a,noVideos:0==w.length})},relativeToViewport:function(){this._obsever&&this._obsever.disconnect(),this._obsever=wx.createIntersectionObserver(this,{observeAll:!0}),this._obsever.relativeToViewport({bottom:100}).observe(".video-item",(function(e){console.log("res.datasetres.datasetres.dataset",e)}))},initPage:function(){d.log("initPageinitPageinitPage"),this.getNextPage(),this.data.end||this.data.loadingNextPage&&this.initPage()},initPage2:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d.log("initPageinitPageinitPage2"),t.next=3,e.getNextPage2();case 3:if(!e.data.end){t.next=5;break}return t.abrupt("return");case 5:return t.next=7,e.initPage2();case 7:case"end":return t.stop()}}),t)})))()},getNextPage:function(){var e=this;return n(a.default.mark((function n(){var s,o,c,d,r,l,h,u;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e.data.end&&!e.data.loadingVideo){a.next=2;break}return a.abrupt("return");case 2:e.setData({loadingVideo:!0}),s=!1,o=e.data.page,c=e.data.curVideoPage,(d=w[c])&&!e.data.videos[c]&&e.setData(i({},"videos[".concat(c,"]"),{formatDate:d.formatDate,data:[]})),r=[],[],l=o*e.data.pageSize,h=l;case 12:if(!(h<d.data.length)){a.next=19;break}if(r.push(d.data[h]),!(r.length>=e.data.pageSize)){a.next=16;break}return a.abrupt("break",19);case 16:h++,a.next=12;break;case 19:for(o+=1,r.length<e.data.pageSize&&(w[c+1]?(c+=1,o=0):s=!0),u=0;u<r.length;u++)C["videos[".concat(e.data.videos.length-1,"].data[").concat(l+u,"]")]=r[u];Object.keys(C).length>50||s?(e.setData(t(t({},C),{},{page:o,curVideoPage:c,end:s,loadingVideo:!1,firstLoad:!1,loadingNextPage:!1})),C={}):e.setData({page:o,curVideoPage:c,end:s,loadingVideo:!1});case 23:case"end":return a.stop()}}),n)})))()},getNextPage2:function(){var e=this;return n(a.default.mark((function n(){var s,o,c,d,r,l,h,u,f,g;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!e.data.end&&!e.data.loadingVideo){a.next=2;break}return a.abrupt("return");case 2:e.setData({loadingVideo:!0}),s=!1,o=e.data.page,c=e.data.page2,d=e.data.curVideoPage,(r=w[d])&&!e.data.videos[d]&&e.setData(i({},"videos[".concat(d,"]"),{formatDate:r.formatDate,data:[]})),l=[],[],h=o*e.data.pageSize+c*e.data.pageSize2,u=h;case 13:if(!(u<r.data.length)){a.next=20;break}if(l.push(r.data[u]),!(l.length>=e.data.pageSize2)){a.next=17;break}return a.abrupt("break",20);case 17:u++,a.next=13;break;case 20:for(c+=1,l.length<e.data.pageSize2&&(w[d+1]?(d+=1,c=0,o=0):s=!0),f={},g=0;g<l.length;g++)f["videos[".concat(e.data.videos.length-1,"].data[").concat(h+g,"]")]=l[g];e.setData(t(t({},f),{},{page2:c,page:o,curVideoPage:d,end:s,loadingVideo:!1}),(function(){}));case 25:case"end":return a.stop()}}),n)})))()},getVideoThumbnail:function(e,t,a){return new Promise((function(n,i){m.push({resolve:n,reject:i,id:e,index1:t,index2:a}),d.log("_getVideoThumbnailAction",m)}))},scrolltolower:function(){this.setData({loadingNextPage:!0}),this.initPage()},clickVideo:function(e){var t=e.currentTarget.dataset.index.split("-"),a=this.data.videos[t[0]].data[t[1]];d.log("clickVideo",t,JSON.stringify(a)),a.size&&(this.data.selectMode?a.selected?this.setData(i({sendFileNum:this.data.sendFileNum-1,sendFileSize:this.data.sendFileSize-a.size},"videos[".concat(t[0],"].data[").concat(t[1],"].selected"),!1)):a.size>=2e9?wx.showToast({icon:"none",title:"本视频".concat((a.size/1e3/1e3/1e3).toFixed(2)+"GB","，单文件最大支持2GB")}):this.setData(i({sendFileNum:this.data.sendFileNum+1,sendFileSize:this.data.sendFileSize+a.size},"videos[".concat(t[0],"].data[").concat(t[1],"].selected"),!0)):this.data.showPreview?this.setData(i({},"videos[".concat(t[0],"].data[").concat(t[1],"].played"),!0)):(this.cancelPlay(),this.shouldLoadNextPage(this.data.videos[t[0]].data[t[1]].index),this.setData(i(i({currentSwiperIndex:this.data.videos[t[0]].data[t[1]].index,previewDate:this.data.videos[t[0]].formatDate,previewSize:this.data.videos[t[0]].data[t[1]].size,showPreview:!0},"videos[".concat(t[0],"].data[").concat(t[1],"].played"),!0),"canPlayVideo",!1)),r.report2("sendfile_playvideo",{from:this.data.from})))},cancelPlay:function(){for(var e=0;e<this.data.videos.length;e++)for(var t=0;t<this.data.videos[e].data.length;t++)this.data.videos[e].data[t].played&&this.setData(i({},"videos[".concat(e,"].data[").concat(t,"].played"),!1))},cancelPreview:function(){this.setData({showPreview:!1,scrollintoview:"vlist"+this.data.currentSwiperIndex})},onSwiperChange:function(e){d.log("onSwiperChangeonSwiperChange",e);var t=e.detail.current;if(t!=this.data.currentSwiperIndex){this.setData({currentSwiperIndex:t,canPlayVideo:!1}),this.shouldLoadNextPage(t);for(var a=0;a<this.data.videos.length;a++)for(var n=0;n<this.data.videos[a].data.length;n++)this.data.videos[a].data[n].index==t?this.setData(i({previewDate:this.data.videos[a].formatDate,previewSize:this.data.videos[a].data[n].size},"videos[".concat(a,"].data[").concat(n,"].played"),!0)):this.data.videos[a].data[n].played&&this.setData(i({},"videos[".concat(a,"].data[").concat(n,"].played"),!1))}},shouldLoadNextPage:function(e){var t=this.data.videos.length-1,a=this.data.videos[t].data.length-1;e>this.data.videos[t].data[a].index-9&&(this.setData({loadingNextPage:!0}),this.initPage())},longpressVideo:function(e){if(!this.data.selectMode){var t=e.currentTarget.dataset.index.split("-"),a=this.data.videos[t[0]].data[t[1]];a.size&&(a.size>=2e9?wx.showToast({icon:"none",title:"本视频".concat((a.size/1e3/1e3/1e3).toFixed(2)+"GB","，单文件最大支持2GB")}):this.setData(i({selectMode:!0,sendFileNum:1,sendFileSize:a.size},"videos[".concat(t[0],"].data[").concat(t[1],"].selected"),!0)))}},changeSelectMode:function(){this.data.selectMode?this.cancelSelect():this.setData({sendFileSize:0,sendFileNum:0,selectMode:!0})},cancelSelect:function(e){for(var t=0;t<this.data.videos.length;t++)for(var a=0;a<this.data.videos[t].data.length;a++)this.data.videos[t].data[a].selected&&this.setData(i({},"videos[".concat(t,"].data[").concat(a,"].selected"),!1));this.setData({selectMode:!1})},beginSave:function(){if(this.data.sendFileNum>0){var e=[];this.data.videos.forEach((function(t){t.data.forEach((function(t){t.selected&&(t.status="ready",e.push(t))}))})),this.setData({fileInfo:e,sendFileIndex:0}),y=!0,this.beginReceiveFile()}},saveone:function(){var e=this;if(d.log("saveoneclick"),this.data.previewSize>=2e9)wx.showToast({icon:"none",title:"本视频".concat((this.data.previewSize/1e3/1e3/1e3).toFixed(2)+"GB","，单文件最大支持2GB")});else{var t=[];this.data.videos.forEach((function(a){a.data.forEach((function(a){a.index==e.data.currentSwiperIndex&&(a.status="ready",t.push(a))}))}));var a=wx.createVideoContext("nowVideo");a.pause(),this.data.progressGesture&&a.exitFullScreen(),this.setData({sendFileNum:1,sendFileSize:this.data.previewSize,fileInfo:t,sendFileIndex:0}),y=!0,this.beginReceiveFile()}},closeMini:function(){wx.exitMiniProgram()},bindplay:function(){d.log("开始播放"),this.setData({canPlayVideo:!0})},bindloadedmetadata:function(){d.log("元数据加载完")},bindfullscreenchange:function(e){this.setData({progressGesture:e.detail.fullScreen})},bindcontrolstoggle:function(e){this.setData({controlsShow:e.detail.show})},tmsAutoReport:!0,tmsReportEvents:[{name:"copyPwd",type:"catch:tap"},{name:"connectWifi",type:"catch:tap"},{name:"scrolltolower",type:"bind:scrolltolower"},{name:"clickVideo",type:"catch:tap"},{name:"longpressVideo",type:"catch:longpress"},{name:"changeSelectMode",type:"catch:tap"},{name:"beginSave",type:"catch:tap"},{name:"cancelPreview",type:"catch:tap"},{name:"bindplay",type:"bind:play"},{name:"bindloadedmetadata",type:"bind:loadedmetadata"},{name:"bindfullscreenchange",type:"bind:fullscreenchange"},{name:"bindcontrolstoggle",type:"bind:controlstoggle"},{name:"saveone",type:"catch:tap"},{name:"beginReceiveFile",type:"catch:tap"},{name:"stopSend",type:"catch:tap"},{name:"backBrowseSuccess",type:"catch:tap"},{name:"backBrowsefail",type:"catch:tap"},{name:"retry",type:"catch:tap"},{name:"closeMini",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/sendfile/sendfile.js'});require("modules/trails/pages/sendfile/sendfile.js");