$gwx11_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_15 || [];
function gz$gwx11_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponItem'])
Z([3,'coupon-right flex-column'])
Z([[7],[3,'useRange']])
Z([[7],[3,'useTimeRange']])
Z([3,'productItem'])
Z([3,'discountItem'])
Z([[7],[3,'reward']])
Z([[2,'!='],[[7],[3,'type']],[1,1]])
Z([[7],[3,'validTime']])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,1]])
Z([3,'img-size open-package-mask flex-column'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,2]])
Z([3,'detail-panel flex-column list-detail'])
Z([3,'justify-content: normal;'])
Z([[6],[[7],[3,'rewardList']],[3,'length']])
Z([3,'rewardItem'])
Z([[7],[3,'rewardList']])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'secondTitle']],[[6],[[7],[3,'rewardItem']],[3,'productDesc']]])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,3]])
Z([3,'detail-panel flex-column'])
Z([[2,'=='],[[7],[3,'rewardType']],[1,3]])
Z([[10],[[7],[3,'couponInfo']]])
Z(z[0])
Z([[2,'=='],[[7],[3,'rewardType']],[1,4]])
Z([[10],[[7],[3,'productInfo']]])
Z(z[4])
Z([[2,'||'],[[2,'=='],[[7],[3,'rewardType']],[1,1]],[[2,'=='],[[7],[3,'rewardType']],[1,2]]])
Z([[10],[[7],[3,'discountItem']]])
Z(z[5])
Z([[7],[3,'btnMainName']])
Z([[7],[3,'btnSubName']])
Z([[2,'!='],[[7],[3,'rewardStatus']],[1,0]])
Z([3,'onCloseAddress'])
Z([3,'top: 33%'])
Z([[6],[[7],[3,'addressInfo']],[3,'showAddress']])
Z([[7],[3,'activityId']])
Z([[6],[[7],[3,'addressInfo']],[3,'addressFlag']])
Z([[6],[[7],[3,'addressInfo']],[3,'data']])
Z([3,'onAddressSubmit'])
Z([[6],[[7],[3,'addressInfo']],[3,'encryptRewardValue']])
Z([[6],[[7],[3,'liveInfo']],[3,'videoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_15=true;
var x=['./pages/video_channel/index/components/my-reward/my-reward.wxml'];d_[x[0]]={}
d_[x[0]]["couponItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':couponItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["productItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':productItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["discountItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':discountItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,8,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var o0C=_v()
_(r,o0C)
if(_oz(z,9,e,s,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',10,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,11,e,s,gg)){aBD.wxVkey=1
}
else{aBD.wxVkey=2
var tCD=_v()
_(aBD,tCD)
if(_oz(z,12,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
}
aBD.wxXCkey=1
_(o0C,lAD)
}
else if(_oz(z,13,e,s,gg)){o0C.wxVkey=2
var eDD=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,16,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,20,fID,oHD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return cJD
}
oFD.wxXCkey=2
_2z(z,18,xGD,e,s,gg,oFD,'rewardItem','index','index')
}
else{bED.wxVkey=2
}
bED.wxXCkey=1
_(o0C,eDD)
}
else if(_oz(z,21,e,s,gg)){o0C.wxVkey=3
var cMD=_n('view')
_rz(z,cMD,'class',22,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,23,e,s,gg)){oND.wxVkey=1
var tQD=_v()
_(oND,tQD)
var eRD=_oz(z,25,e,s,gg)
var bSD=_gd(x[0],eRD,e_,d_)
if(bSD){
var oTD=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
tQD.wxXCkey=3
bSD(oTD,oTD,tQD,gg)
gg.f=cur_globalf
}
else _w(eRD,x[0],121,26)
}
else if(_oz(z,26,e,s,gg)){oND.wxVkey=2
var xUD=_v()
_(oND,xUD)
var oVD=_oz(z,28,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],124,26)
}
else if(_oz(z,29,e,s,gg)){oND.wxVkey=3
var hYD=_v()
_(oND,hYD)
var oZD=_oz(z,31,e,s,gg)
var c1D=_gd(x[0],oZD,e_,d_)
if(c1D){
var o2D=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
hYD.wxXCkey=3
c1D(o2D,o2D,hYD,gg)
gg.f=cur_globalf
}
else _w(oZD,x[0],127,26)
}
else{oND.wxVkey=4
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,32,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,33,e,s,gg)){aPD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
_(o0C,cMD)
}
else if(_oz(z,34,e,s,gg)){o0C.wxVkey=4
}
var l3D=_mz(z,'popup',['bindclose',35,'contentStyle',1,'show',2],[],e,s,gg)
var a4D=_mz(z,'add-address',['activityId',38,'addressFlag',1,'addressInfo',2,'bindaddstatus',3,'encryptValue',4,'videoId',5],[],e,s,gg)
_(l3D,a4D)
_(r,l3D)
o0C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = [$gwx11_XC_15, './pages/video_channel/index/components/my-reward/my-reward.wxml'];else __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = $gwx11_XC_15( './pages/video_channel/index/components/my-reward/my-reward.wxml' );
	;__wxRoute = "pages/video_channel/index/components/my-reward/my-reward";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/my-reward/my-reward.js";define("pages/video_channel/index/components/my-reward/my-reward.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var i=[],a=!0,o=!1,d=void 0;try{for(var r,n=e[Symbol.iterator]();!(a=(r=n.next()).done)&&(i.push(r.value),!t||i.length!==t);a=!0);}catch(e){o=!0,d=e}finally{try{!a&&n.return&&n.return()}finally{if(o)throw d}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/index.js")),o=require("../../../common/object"),d=require("../../../../../bases/component.js"),r=require("../../../../../common/utils"),n=require("../../../../../common/navigator.js"),s=require("../../../common/log"),c=require("../../../../../common/fe_report/usability");new d.JDComponent({properties:{drawType:{type:Number,value:0},activityData:{type:Object,value:{}},liveInfo:{type:Object,value:{feedId:"",nonceId:"",videoId:"",videoName:"",isLiveClose:!0}},rewardStatus:{type:Number,value:0,observer:function(e){8==e||9==e?this.drawReward():2==e?this.fetRewardList(0,!0):4==e||6==e?this.fetchSingleReward(1):5==e||7==e?this.fetchSingleReward(2):1==e&&this.exposureReport("W_jdgwxcx_videofans_lotteryExpo",1)}},activityId:{type:String,value:""},inviteLevel:{type:String,value:""}},store:{addressInfo:{data:{name:"",address:"",mobile:""},encryptRewardValue:"",addressFlag:0}},data:{addressInfo:{showAddress:!1,addressFlag:-1,data:{name:"",mobile:"",address:""},encryptRewardValue:""},rewardList:[],rewardType:-1,videoName:"京东JD.COM",couponInfo:{usageThreshold:"",useTimeRange:"",useRange:"",quota:0,isMax:!1},productInfo:{productPic:"",productName:"",encryptRewardValue:""},discountItem:{reward:0,type:-1,unitName:"",validTime:""},videoId:"",btnMainType:0,btnMainName:"",btnSubType:0,btnSubName:""},created:function(){this.drawReward=(0,r.throttle)(this.drawReward,3e3),this.fetRewardList=(0,r.throttle)(this.fetRewardList,3e3),this.triggerEventFun=(0,r.debounce)(this.triggerEventFun,200)},methods:{setStore:function(e){var t=this.store||{};this.store=Object.assign({},t,e)},getStore:function(e){var t=this.store||{};return e?t[e]:t},openLiveChannel:function(e){var t=this;try{var i=this.data.liveInfo||{},a=i.nonceId,o=void 0===a?"":a,d=i.feedId,r=void 0===d?"":d,n=i.videoId,s=void 0===n?"":n;wx.openChannelsLive?o&&r&&s?(wx.openChannelsLive({feedId:r,nonceId:o,finderUserName:s,success:function(i){t.clickReport(e,"W_jdgwxcx_videofans_liveAllow")},fail:function(i){t.clickReport(e,"W_jdgwxcx_videofans_liveCancel")}}),this.exposureReport("W_jdgwxcx_videofans_liveExpo",e)):this.showToast("跳转失败，参数异常请稍后重试~"):this.showToast("跳转失败，请升级微信最新版本后重试~~")}catch(e){this.showToast("跳转失败，请升级微信最新版本后重试！~")}},triggerEventFun:function(e,t,i){this.triggerEvent(e,t,i)},showToast:function(e){wx.showToast({title:e,icon:"none",duration:3e3})},dispatchBtnEvent:function(e,t){if(1==e)this.openLiveChannel(t);else if(2==e||5==e){this.exposureReport("W_jdgwxcx_videofans_addressExpo");var a=this.getStore("addressInfo")||{};this.setData({addressInfo:i({},a,{showAddress:!0})})}},onCloseAddress:function(){this.setData({"addressInfo.showAddress":!1})},onBtnTap:function(e){var t=this.data,i=t.btnMainType,a=void 0===i?0:i,o=t.rewardType,d=void 0===o?0:o,r=t.activityId,n=void 0===r?"":r,c=t.videoId,v=void 0===c?"":c,u=t.rewardStatus,p=void 0===u?0:u,l=e.target.dataset.type,f=void 0===l?0:l,y=0;if(3==p?y=1:6==p||7==p?y=3:4!=p&&5!=p||(y=2),1==f)this.dispatchBtnEvent(a,1),s.ZwReport.click({event:e,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveMain",eparam:{source:y,type:d,status:a,activityid:n,contentid:v}});else if(2==f){var w=this.data.btnSubType,m=void 0===w?0:w;this.dispatchBtnEvent(m,2),s.ZwReport.click({event:e,pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveSub",eparam:{source:y,type:d,status:m,activityid:n,contentid:v}})}},onDrawReward:function(e){this.clickReport(1,"W_jdgwxcx_videofans_lottery",e),this.drawReward(!0)},getReportParmas:function(e,t){var i=this.data,a=i.activityId,o=void 0===a?"":a,d=i.liveInfo,r=void 0===d?{}:d,n=i.activityData,s=void 0===n?{}:n,c=0,v=o;try{o||(v=s.activityId),c=s.rewardInfo.rewardType}catch(e){}t&&(c=t);var u={type:c,activityid:v,contentid:r.videoId||""};return e&&(u.source=e),u},clickReport:function(e,t,i,a){var o=this.getReportParmas(e,a);s.ZwReport.click({eid:t,event:i,eparam:o,pageId:"W_jdgwxcx_video"})},exposureReport:function(e,t){var i=this.getReportParmas(t);s.ZwReport.exposure({eid:e,eparam:i,pageId:"W_jdgwxcx_video"})},onClickRule:function(e){try{this.data.activityData.activityRuleUrl&&(0,n.goto)(this.data.activityData.activityRuleUrl||"")}catch(e){}},onClickMyReward:function(e){this.clickReport(1,"W_jdgwxcx_videofans_myPrizes",e),this.fetRewardList(0,!0)},onItemTap:function(e){var t=e.target.dataset,a=t.url,o=void 0===a?"":a,d=t.type,r=void 0===d?-1:d,s=t.address,c=void 0===s?{}:s;4!=r?(this.clickReport(null,"W_jdgwxcx_videofans_ViewPrizes",e,r),this.$setTimeout(function(){(0,n.goto)(o)},500)):(this.clickReport(null,"W_jdgwxcx_videofans_fillinAddress",e),this.exposureReport("W_jdgwxcx_videofans_addressExpo"),this.setData({addressInfo:i({},c,{showAddress:!0})}))},getItemIcon:function(e){return 1==e?"https://img10.360buyimg.com/imagetools/jfs/t1/197240/9/10252/4386/61504716E848abc76/4b1030e7622f4aef.png":2==e?"https://img10.360buyimg.com/imagetools/jfs/t1/107681/3/18592/4793/61504717Ee4cd9562/ac20cd4866835072.png":3==e?"https://img11.360buyimg.com/imagetools/jfs/t1/211563/5/2284/4594/61504717E84441e6e/f80c3120f73a8197.png":""},fetchSingleReward:function(e){var t=this,o=this.data,d=o.activityId,r=void 0===d?"":d,n=o.inviteLevel,c=void 0===n?0:n,v=o.liveInfo,u=void 0===v?{}:v,p=u.videoId,l=void 0===p?"":p,f=u.isLiveClose,y=void 0!==f&&f,w=u.videoName,m=void 0===w?"":w;a.default.getRewardDetailList({activityId:r,activityType:e}).then(function(a){if("string"==typeof a||"number"==typeof a){"string"==typeof a&&t.showToast(a);var o=0,d=0;y?o=1==c?4:3:(o=1,d=1==c?4:3);var n=[t.getBtnName(o),t.getBtnName(d)],v=n[0],u=n[1];t.setData({videoName:m,btnMainType:o,btnSubType:d,activityId:r,btnSubName:u,btnMainName:v,rewardStatus:3,rewardType:"number"==typeof a?-1:-2}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:6,activityid:r,contentid:l,source:e}})}else{var p=a[0]||{},f=p.rewardType,w=void 0===f?-1:f,g=p.reward,h=void 0===g?0:g,b=p.validTime,x=void 0===b?"":b,I=p.addressFlag,_=void 0===I?0:I,R=p.productPic,T=void 0===R?"":R,S=p.productName,N=void 0===S?"":S,j=p.mobile,W=void 0===j?"":j,D=p.address,E=void 0===D?"":D,L=p.name,M=void 0===L?"":L,B=p.title,A=void 0===B?"":B,C=p.usageThreshold,F=void 0===C?"":C,V=p.secondTitle,k=void 0===V?"":V,q=p.encryptRewardValue,P=void 0===q?"":q,O={reward:0,type:-1,unitName:"",validTime:""},Z={},z={};if(1==w)O=i({},O,{reward:h,type:w,unitName:"京豆"});else if(2==w)O=i({},O,{reward:h,validTime:x,unitName:"红包",type:w});else if(3==w)Z={quota:h,useRange:k,usageThreshold:F?"满"+F+"可用":A||"",useTimeRange:x,isMax:(""+h).length>=4};else if(4==w){z={productPic:T,productName:N};var U=t.getStore().addressInfo,J=void 0===U?{}:U;t.setStore({addressInfo:i({},J,{name:M,mobile:W,address:E,addressFlag:_,encryptRewardValue:P})})}var $=0,G=0;4==w?($=1==_?5:2,G=1==c?4:3):y?$=1==c?4:3:($=1,G=1==c?4:3);var H=[t.getBtnName($),t.getBtnName(G)],K=H[0],Q=H[1];t.setData({videoName:m,couponInfo:Z,activityId:r,btnMainType:$,btnSubType:G,btnSubName:Q,rewardType:w,btnMainName:K,productInfo:z,discountItem:O,rewardStatus:3}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:w,activityid:r,contentid:l,source:e}})}})},fetRewardList:function(e,t){var d=this,r=this.data.activityId,n=void 0===r?"":r;a.default.getRewardDetailList({activityId:n,activityType:e}).then(function(e){if(t&&d.exposureReport("W_jdgwxcx_videofans_ViewPrizesExpo"),"string"==typeof e||"number"==typeof e)"string"==typeof e&&d.showToast(e),d.setData({activityId:n,rewardStatus:2,rewardList:[]});else{var a=e.reduce(function(e,t){if((0,o.isObjectNotNull)(t)){var a=t.rewardType,r=void 0===a?-1:a,n=d.getItemIcon(r)||"",s="去查看",c=t.title||["","京豆","红包","优惠券"][r]||"",v={};4==r&&(v={data:{name:t.name||"",address:t.address||"",mobile:t.mobile||""},encryptRewardValue:t.encryptRewardValue||"",addressFlag:t.addressFlag},s=1==t.addressFlag?"去查看":"填写地址"),e.push(i({},t,{addressInfo:v,icon:n,title:c,btnText:s}))}return e},[]);d.setData({activityId:n,rewardList:a,rewardStatus:2})}})},onAddressSubmit:function(e){var t=e.detail||{},i=t.status,a=void 0===i?0:i,o=t.addressInfo,d=void 0===o?{}:o,r=this.data.rewardStatus,n=void 0===r?0:r;1==a&&(2==n?(this.setData({addressInfo:{}}),this.fetRewardList(0,!1)):3==n&&this.setData({btnMainType:5,btnMainName:"去查看"}),this.setStore({addressInfo:{data:{name:d.name||"",address:d.address||"",mobile:d.mobile||""},encryptRewardValue:d.encryptRewardValue||"",addressFlag:1}}))},getBtnName:function(e){return["","去看直播","填写地址","分享好友来玩","分享再领福利","去查看"][e]},getBtnType:function(e,t,i,a){var o=(this.data.liveInfo||{}).isLiveClose,d=2==a,r=0,n=0,s=!(void 0!==o&&o);return e?(r=2,n=s?1:t||i||d?3:4):s?(r=1,n=t||i||d?3:4):r=t?3:i||d?3:4,[r,n]},drawReward:function(){var d=this,r=this.data,n=r.drawType,v=void 0===n?"":n,u=r.activityId,p=void 0===u?"":u,l=r.liveInfo,f=(void 0===l?{}:l).videoId,y=void 0===f?"":f;a.default.drawReward({activityId:p,assignmentType:v},!0).then(function(a){if("object"===(void 0===a?"undefined":t(a))){var r=a.data,n=void 0===r?{}:r,u=a.subCode,l=void 0===u?1:u,f=n||{},w=f.hbInfo,m=void 0===w?{}:w,g=f.rewardType,h=void 0===g?-1:g,b=f.couponInfo,x=void 0===b?{}:b,I=f.productInfo,_=void 0===I?{}:I,R=f.videoName,T=void 0===R?"":R,S=f.fissionActivitySwitch,N=void 0===S?0:S,j=f.userFissionActivityStatus,W=void 0===j?0:j;if(0==l){var D={reward:0,type:-1,unitName:"",validTime:""},E={};1==h?D=i({},D,{type:h,reward:n.quantity,unitName:"京豆"}):2==h?D=i({},D,{unitName:"红包",type:h,reward:m.discount,validTime:m.validTime}):3==h&&(E=i({},x,{usageThreshold:x.usageThreshold?"满"+x.usageThreshold+"可用":"",isMax:(""+x.quota).length>=4})),(0,c.umpBiz)({bizid:1489,operation:30,result:100,message:"福利领取中奖按钮："+(0,o.convertToString)({data:n,rewardType:h,fissionActivitySwitch:N,userFissionActivityStatus:W,subCode:l,drawType:v})});var L=d.getBtnType(4==h,0==N,1==W,v),M=e(L,2),B=M[0],A=M[1],C=[d.getBtnName(B),d.getBtnName(A)],F=C[0],V=C[1];d.setData({videoId:y,videoName:T,activityId:p,btnMainType:B,btnSubType:A,btnSubName:V,btnMainName:F,productInfo:_,discountItem:D,rewardStatus:3,couponInfo:E,rewardType:n.rewardType}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:h,activityid:p,contentid:y,source:1}});var k=d.getStore().addressInfo,q=void 0===k?{}:k;d.setStore({addressInfo:i({},q,{addressFlag:0,encryptRewardValue:_.encryptRewardValue||""})})}else{var P=d.getBtnType(!1,0==N,1==W,v),O=e(P,2),Z=O[0],z=O[1];(0,c.umpBiz)({bizid:1489,operation:30,result:101,message:"福利领取未中奖按钮："+(0,o.convertToString)({data:n,rewardType:h,fissionActivitySwitch:N,userFissionActivityStatus:W,subCode:l,drawType:v})});var U=[d.getBtnName(Z),d.getBtnName(z)],J=U[0],$=U[1];d.setData({videoId:y,videoName:T,activityId:p,btnSubName:$,btnMainName:J,btnMainType:Z,btnSubType:z,rewardStatus:3,rewardType:-1}),s.ZwReport.exposure({pageId:"W_jdgwxcx_video",eid:"W_jdgwxcx_videofans_ReceiveExpo",eparam:{type:5,activityid:p,contentid:y,source:1}})}}else d.setData({activityId:p}),d.showToast(a)})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/my-reward/my-reward.js'});require("pages/video_channel/index/components/my-reward/my-reward.js");