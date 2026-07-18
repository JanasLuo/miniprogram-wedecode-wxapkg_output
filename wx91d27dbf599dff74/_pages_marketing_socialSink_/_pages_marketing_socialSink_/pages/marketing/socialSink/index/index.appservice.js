$gwx71_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_8 || [];
function gz$gwx71_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'query']])
Z([[6],[[7],[3,'blessData']],[3,'retainPopUpInfo']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'requestError']]]])
Z([3,'page-bless-wrapper'])
Z([a,[3,'background-color:'],[[2,'||'],[[6],[[7],[3,'blessData']],[3,'colorValue']],[1,'#000']],[3,';']])
Z([[7],[3,'isObjectState']])
Z([[7],[3,'blessData']])
Z([3,'onChangeTpl'])
Z(z[7])
Z(z[1])
Z([3,'music-position'])
Z([[6],[[7],[3,'blessData']],[3,'musicUrl']])
Z([[6],[[7],[3,'blessData']],[3,'blessRewardInfo']])
Z(z[13])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'requestError']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'bind-layer'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_8=true;
var x=['./pages/marketing/socialSink/index/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_8_1()
var oBB=e_[x[0]].i
var tEB=_n('loading')
_rz(z,tEB,'show',0,e,s,gg)
_(r,tEB)
var eFB=_mz(z,'nav-bar',['query',1,'retainPopUpInfo',1],[],e,s,gg)
_(r,eFB)
var lCB=_v()
_(r,lCB)
if(_oz(z,3,e,s,gg)){lCB.wxVkey=1
var bGB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var xIB=_mz(z,'video-comp',['isObjectState',6,'pageData',1],[],e,s,gg)
_(bGB,xIB)
var oJB=_mz(z,'flot-share-btn',['bind:changeTpl',8,'pageData',1,'query',2],[],e,s,gg)
_(bGB,oJB)
var fKB=_mz(z,'music-btn',['class',11,'musicUrl',1],[],e,s,gg)
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,13,e,s,gg)){oHB.wxVkey=1
var cLB=_n('luck-reward')
_rz(z,cLB,'blessRewardInfo',14,e,s,gg)
_(oHB,cLB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
_(lCB,bGB)
}
var aDB=_v()
_(r,aDB)
if(_oz(z,15,e,s,gg)){aDB.wxVkey=1
var hMB=_n('error-page')
_(aDB,hMB)
}
_ai(oBB,x[1],e_,x[0],14,2)
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,17,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],15,14)
var aRB=_n('bind-layer')
_rz(z,aRB,'id',18,e,s,gg)
_(r,aRB)
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
oBB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = [$gwx71_XC_8, './pages/marketing/socialSink/index/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = $gwx71_XC_8( './pages/marketing/socialSink/index/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/index.js";define("pages/marketing/socialSink/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},o=require("../../../../bases/page"),a=require("../../../../common/login/login"),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../utils/JDReport")),n=require("./index.service"),s=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=Object.keys(e).map(function(o){var a=e[o];return"object"===(void 0===a?"undefined":t(a))?"":a?o+"="+a:""}).filter(Boolean).join("&");return encodeURIComponent(o)},r={data:{query:{source:"",index:"",templateId:"",groupId:""},blessData:{},requestError:!1,loading:!0,isObjectState:!1,viewtimer:null},onLoad:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.warn("路径参数打印: ",o);var i=o||{},n=i.source,r=i.templateId,c=i.groupId,l=i.index;if("share"!==n){this.setData({loading:!0,viewtimer:Date.now()}),this.ckeckCount=0;var d=function(){t.initData(e({},o))};(0,a.login)({mode:"silent"}).then(function(e){d()}).catch(function(e){d()})}else{var u="/pages/marketing/entry_task/channel?source=socialSinkShare&jumpParams="+s({source:"SZFshare2",templateId:r,groupId:c,index:l});wx.redirectTo({url:u,success:function(){},fail:function(){}})}},onShow:function(){this.setData({viewtimer:Date.now()});var e=this.data,t=e.isShareGotoWx,o=e.isSharegotoWxHb,a=e.isSharegotoWxNoHb,i=e.isErrorSharegotoWxNoHb,n=e.isNeedLogin;t&&this.setData({isShareGotoWx:!1}),o&&(this.setData({isSharegotoWxHb:!1}),wx.showToast({title:"分享成功 你也可以领红包哦~",icon:"none"})),a&&(this.setData({isSharegotoWxNoHb:!1}),wx.showToast({title:"分享成功",icon:"none"})),i&&(this.setData({isErrorSharegotoWxNoHb:!1}),wx.showToast({title:"当前红包分完啦，直接给好友送祝福咯",icon:"none"})),n&&this.setData({isNeedLogin:!1})},onReady:function(){var e=this;this.setData({viewtimer:Date.now()}),getApp().event.on("marketing:socialSink:showLoginLayer",function(t){e.showLoginLayer(t)})},onHide:function(){i.default.exposure({eid:"W_jdgwxcx_sjhpd_viewtimeExpo",eparam:{page_expotime:Date.now()-this.data.viewtimer,source:this.data.query.source||""}})},onUnload:function(){i.default.exposure({eid:"W_jdgwxcx_sjhpd_viewtimeExpo",eparam:{page_expotime:Date.now()-this.data.viewtimer,source:this.data.query.source||""}}),getApp().event.off("marketing:socialSink:showLoginLayer")},onPageScroll:function(e){e.scrollTop>=0&&this.data.isObjectState&&getApp().event.emit("set_sacialSink_vedio_progress",e.scrollTop)},onShareAppMessage:function(e){var t=this,o=e.from,a=void 0===o?"":o,r=this.data.blessData,c=r.templateId,l=void 0===c?"":c,d=r.noHbShareImage,u=r.noHbShareCopy,h=r.blessRewardInfo,g=void 0===h?{}:h,p=r.canSendRedEnvelope,m=void 0!==p&&p,f=g.groupId,v=void 0===f?"":f,S=g.shareText,x=void 0===S?"":S,w=g.shareImage,b=void 0===w?"":w,D="/pages/marketing/entry_task/channel?source=socialSinkShare",y={title:u,imageUrl:d,path:D+"&jumpParams="+s({templateId:l,source:"SZFshare2"})};return"menu"===a&&(i.default.click({eid:"W_jdgwxcx_sjhpd_topshare",eparam:{groupId:v||"",templateId:l||"",source:this.data.query.source||""}}),v)?(this.setData({isSharegotoWxNoHb:!0}),{title:x||y.title,imageUrl:b||y.imageUrl,path:D+"&jumpParams="+s({groupId:v,templateId:l,source:"SZFshare2"})}):(this.setData({isShareGotoWx:!0}),m?new Promise(function(e,o){(0,n.sendBlessShare)({templateId:l}).then(function(o){var a=o.code,i=o.subCode,n=(o.message,o.data);if(0===a&&0===i&&n.groupId){t.setData({isSharegotoWxHb:!0});var r=n.groupId,c={title:n.shareText,imageUrl:n.shareImage,path:D+"&jumpParams="+s({groupId:r,source:"SZFshare2"})};e(c)}else t.setData({isErrorSharegotoWxNoHb:!0}),e(y)}).catch(function(o){t.setData({isErrorSharegotoWxNoHb:!0}),e(y)})}):(this.setData({isSharegotoWxNoHb:!0}),y))},initData:function(e){this.setData({query:e}),i.default.pv({pparam:{source:e.source||""}}),this.getBlessData(e)},getBlessData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("-------------get: ",t);var o=t.groupId,a=t.templateId,s=t.index,r={};o?r.groupId=o:a?r.templateId=a:r.index=s,this.setData({requestError:!1,loading:!0}),(0,n.getMainPage)(r).then(function(t){var o=t.code,a=t.subCode,n=t.data;if(0===o&&0===a){e.setData({blessData:n,loading:!1});var s=n.blessRewardInfo,r=void 0===s?{}:s;0===r.openFlag&&1===r.status&&(e.setData({isObjectState:!0}),i.default.exposure({eid:"W_jdgwxcx_sjhpd_redbagprogressExpo",eparam:{}}))}else e.setData({requestError:!0,loading:!1})}).catch(function(t){e.setData({requestError:!0,loading:!1})})},onChangeTpl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setData({isObjectState:!1});var o=t.detail,a=(void 0===o?{}:o).templateId,i=void 0===a?"":a,n=this.data,s=n.query,r=void 0===s?{}:s,c=n.blessData,l=(void 0===c?{}:c).index;this.getBlessData({templateId:i,index:l}),this.setData({query:e({},r,{templateId:i,groupId:""})})},showLoginLayer:function(e){this.selectComponent("#bind-layer").showLayer({isShowLayer:!0,channel:"wx_socialsink",sceneid:60482,returnUrl:"pages/marketing/socialSink/index/index",onBindSuccess:function(){console.log("onBindSuccess"),e&&e()},onBindFail:function(){console.log("onBindFail")},onCloseLayer:function(){console.log("onCloseLayer")},onSwitchSuccess:function(){console.log("onSwitchSuccess")},onSwitchLater:function(){console.log("onSwitchLater")},onSwitchFail:function(){console.log("onSwitchFail")}})}};new o.JDPage(r);
},{isPage:true,isComponent:true,currentFile:'pages/marketing/socialSink/index/index.js'});require("pages/marketing/socialSink/index/index.js");