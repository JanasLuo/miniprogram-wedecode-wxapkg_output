$gwx55_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx55_XC_1 || [];
function gz$gwx55_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx55_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx55_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx55_XC_1=true;
var x=['./pages/flightschedule/pages/middlepage/middlepage.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_XC_1_1()
var hU=e_[x[0]].i
_ai(hU,x[1],e_,x[0],1,1)
var oV=_v()
_(r,oV)
var cW=_oz(z,1,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],2,14)
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx55_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx55_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/flightschedule/pages/middlepage/middlepage.wxml'] = [$gwx55_XC_1, './pages/flightschedule/pages/middlepage/middlepage.wxml'];else __wxAppCode__['pages/flightschedule/pages/middlepage/middlepage.wxml'] = $gwx55_XC_1( './pages/flightschedule/pages/middlepage/middlepage.wxml' );
	;__wxRoute = "pages/flightschedule/pages/middlepage/middlepage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/flightschedule/pages/middlepage/middlepage.js";define("pages/flightschedule/pages/middlepage/middlepage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[3912],{14496:function(e,t,n){var a=n(32180),c=n(57042),i=n(24460),o=n(20597),s=n(21867),r=n(45023),l=n(92954),u=n.n(l),g=n(65542),d=n(14938),p=n(64719),x=n(90201),h=n(71515),b=n(2269),T=function(e){function t(){return(0,c.Z)(this,t),(0,o.Z)(this,t,arguments)}return(0,s.Z)(t,e),(0,i.Z)(t,[{key:"render",value:function(){wx.j("FMq");var e=this.props,t=e.title,n=e.content,a=e.okText,c=e.cancelText,i=e.topImage,o=e.handelOk,s=e.handelCancel;return(0,b.jsx)(h.View,{className:"confirm-component",children:(0,b.jsx)(h.View,{className:"confirm-modal-wrapper",children:(0,b.jsxs)(h.View,{className:"modal-body",children:[i?(0,b.jsx)(h.Image,{className:"modal-image",src:i}):null,(0,b.jsxs)(h.View,{className:"confirm-modal-context",children:[(0,b.jsx)(h.View,{className:"confirm-modal-context__title",children:t}),(0,b.jsx)(h.View,{className:"confirm-modal-context__info",children:n})]}),(0,b.jsxs)(h.View,{className:"confirm-modal-operate",children:[(0,b.jsx)(h.View,{className:"cancel-btn",onClick:s,children:(0,b.jsx)(h.Text,{className:"text-btn",children:c})}),(0,b.jsx)(h.View,{className:"ok-btn",onClick:o,children:(0,b.jsx)(h.Text,{className:"text-btn",children:a})})]})]})})})}}])}(x.Component),f=n(33675),m=n.n(f),w="REFUSE_REQ_DIALOG",S=function(e){function t(){var e;(0,c.Z)(this,t);for(var n=arguments.length,a=new Array(n),i=0;i<n;i++)a[i]=arguments[i];return e=(0,o.Z)(this,t,[].concat(a)),(0,r.Z)(e,"pageId",10650136180),(0,r.Z)(e,"current",(0,l.getCurrentInstance)()),(0,r.Z)(e,"state",{showButton:!0,isCancelOpt:!1,isSubscribe:d.Lg.INIT,requestDialogVisible:!1,opType:"",title:"",content:"",isAttend:!1,pageUrl:""}),(0,r.Z)(e,"navigateToBack",(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("9BX");var n=Object.keys(t||{}).map((function(e){return"".concat(e,"=").concat(t[e])})).join("&");u().eventCenter.trigger("MIDDLE_PAGE_OP_RESULT",{pageUrl:n?"".concat(decodeURIComponent(e.state.pageUrl),"#").concat(n):""}),u().navigateBack()})),(0,r.Z)(e,"closeReqDialog",(function(){wx.j("pvB"),p.StorageSync.set(w,"REFUSED",144e4),(0,p.ubtTrace)("c_popup_cancelpush_click"),e.navigateToBack({hasRefusedIn24h:"REFUSED"})})),(0,r.Z)(e,"handleReqDialogOK",(function(){wx.j("hee"),e.handleSubscribeMsg((function(){wx.j("glp"),e.getSubscribeInfo((function(){wx.j("03S"),setTimeout((function(){wx.j("9ll"),e.state.isSubscribe===d.Lg.YES?e.navigateToBack({isSubscribe:d.Lg.YES}):e.navigateToBack()}),100)}))})),(0,p.ubtTrace)("c_popup_addpush_click")})),(0,r.Z)(e,"getSubscribeInfo",(function(t){wx.j("Jjo");var n=function(){wx.j("Pti"),t&&t(),(0,p.ubtTrace)("c_get_subscribe_fail")};try{m().mkt.getSubscribeMsgInfo(d.Mo,(function(n){wx.j("gm7");var a=(n||{}).templateSubscribeStateInfos,c=a&&a.length>0&&a.every((function(e){return e&&0!==e.subscribeState}));e.setState({isSubscribe:c?d.Lg.YES:d.Lg.NO}),t&&t()}),n)}catch(e){n()}})),(0,r.Z)(e,"handleOpenSetting",(function(){wx.j("Aea"),(0,p.ubtTrace)("c_addpush_click"),u().openSetting()})),(0,r.Z)(e,"handleCancel",(function(){wx.j("isB"),(0,p.ubtTrace)("c_cancelpush_click"),e.state.isAttend?e.navigateToBack():e.navigateToBack({attendFlight:!0})})),(0,r.Z)(e,"handleConfirmShow",(function(){wx.j("aPD"),e.setState({isCancelOpt:!0})})),(0,r.Z)(e,"handleSubscribeMsg",(function(t){wx.j("Z0b");var n=e.state,a=n.isSubscribe;n.isAttend?(0,p.ubtTrace)("c_addpush_buttom_click"):(0,p.ubtTrace)("c_addflight_andpush_click"),e.setState({isCancelOpt:!1});var c=function(){wx.j("xQx"),e.handleConfirmShow(),t&&t(),(0,p.ubtTrace)("c_set_subscribe_fail")};try{a===d.Lg.YES?e.handleOpenSetting():m().mkt.subscribeMsg(d.Mo,(function(n){wx.j("ZGK"),(n||{}).templateSubscribeStateInfos||e.handleConfirmShow(),t&&t()}),c)}catch(e){c()}})),(0,r.Z)(e,"handleNoticeDialogOK",(function(){wx.j("pdF");e.handleSubscribeMsg((function(){wx.j("TG8"),setTimeout((function(){wx.j("JkY");var t=e.state,n=t.isAttend;t.isCancelOpt?e.setState({opType:"setting"}):n?e.navigateToBack({isSubscribe:d.Lg.YES}):e.navigateToBack({isSubscribe:d.Lg.YES,attendFlight:!0})}),100)}))})),(0,r.Z)(e,"closeNoticeDialog",(function(){wx.j("CIf"),e.navigateToBack()})),e}return(0,s.Z)(t,e),(0,i.Z)(t,[{key:"componentDidMount",value:function(){wx.j("nhV");var e=this.current.router,t=e&&e.params,n=t.opType,a=void 0===n?"":n,c=t.title,i=void 0===c?"":c,o=t.content,s=void 0===o?"":o,r=t.isAttend,l=t.pageUrl;this.setState({opType:a,title:decodeURIComponent(i),content:decodeURIComponent(s),isAttend:"true"===r,pageUrl:l})}},{key:"render",value:function(){wx.j("Odw");var e=this.state,t=e.opType,n=e.title,a=e.content,c=e.isAttend;return(0,b.jsxs)(b.Fragment,{children:["subscribe"===t&&(0,b.jsx)(T,{title:n,content:a,okText:d.Tl.BUTTON_OK,cancelText:d.Tl.BUTTON_CANCEL,topImage:"https://pic.c-ctrip.com/AssetCatalog/knr/mix/miniapp/message_subscribe.png",handelOk:this.handleReqDialogOK,handelCancel:this.closeReqDialog}),"notice"===t&&(0,b.jsx)(T,{title:c?d.MY:d.Tq,content:d.gt,okText:c?d.Tl.BUTTON_OK:d.xL.BUTTON_OK,cancelText:c?d.Tl.BUTTON_CANCEL:d.xL.BUTTON_CANCEL,handelOk:this.handleNoticeDialogOK,handelCancel:this.closeNoticeDialog}),"setting"===t&&(0,b.jsx)(T,{title:d.Bb.CONFIRM_TITEL,content:d.Bb.CONFIRM_INFO,okText:d.Bb.BUTTON_OK,cancelText:d.Bb.BUTTON_CANCEL,handelOk:this.handleOpenSetting,handelCancel:this.handleCancel})]})}}])}(g.Z);Page((0,a.createPageConfig)(S,"pages/flightschedule/pages/middlepage/middlepage",{root:{cn:[]}},{navigationBarTitleText:"航班助手",navigationBarBackgroundColor:"#0086f6",navigationBarTextStyle:"white"}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},33675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[4687,2107,1216,8592],(function(){return t=14496,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/flightschedule/pages/middlepage/middlepage.js'});require("pages/flightschedule/pages/middlepage/middlepage.js");