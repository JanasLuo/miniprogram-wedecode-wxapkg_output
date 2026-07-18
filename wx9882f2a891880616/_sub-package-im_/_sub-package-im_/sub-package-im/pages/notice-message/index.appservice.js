$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasMore']]],[[2,'==='],[[6],[[7],[3,'messages']],[3,'length']],[1,0]]])
Z([a,[3,'暂时没有'],z[0],[3,'哦']])
Z([[7],[3,'messages']])
Z([3,'id'])
Z([3,'onItemAppear'])
Z([3,'onTap'])
Z([[7],[3,'item']])
Z([1,true])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,11]])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,6]])
Z([3,'padding'])
Z([[6],[[7],[3,'item']],[3,'time']])
Z(z[7])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,28]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'template']],[3,'name']],[1,'idlefish_message_trade_notify_card']])
Z(z[13])
Z([[6],[[6],[[7],[3,'item']],[3,'content']],[3,'item']])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'template']],[3,'name']],[1,'idlefish_message_server_account_1']])
Z(z[13])
Z(z[18])
Z([[7],[3,'loadError']])
Z([3,'loadMore'])
Z([[7],[3,'hasMore']])
Z([3,'闲鱼是阿里巴巴旗下闲置交易平台，3亿+用户的选择'])
Z([3,'该功能不支持'])
Z([[7],[3,'showNotSupportGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./sub-package-im/pages/notice-message/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
var hCL=_n('navbar')
_rz(z,hCL,'title',0,e,s,gg)
_(r,hCL)
var cBL=_v()
_(r,cBL)
if(_oz(z,1,e,s,gg)){cBL.wxVkey=1
var oDL=_n('empty')
_rz(z,oDL,'title',2,e,s,gg)
_(cBL,oDL)
}
else{cBL.wxVkey=2
var cEL=_n('scroll-view')
cEL.attr['scrollY']=true
var lGL=_v()
_(cEL,lGL)
var aHL=function(eJL,tIL,bKL,gg){
var xML=_mz(z,'appear',['bind:appear',5,'bind:tap',1,'data-item',2,'noRepeat',3],[],eJL,tIL,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,9,eJL,tIL,gg)){oNL.wxVkey=1
var fOL=_n('message-reply-card')
_rz(z,fOL,'message',10,eJL,tIL,gg)
_(oNL,fOL)
}
else if(_oz(z,11,eJL,tIL,gg)){oNL.wxVkey=2
var cPL=_n('view')
_rz(z,cPL,'class',12,eJL,tIL,gg)
var hQL=_n('time')
_rz(z,hQL,'time',13,eJL,tIL,gg)
_(cPL,hQL)
var oRL=_n('msg-card')
_rz(z,oRL,'item',14,eJL,tIL,gg)
_(cPL,oRL)
_(oNL,cPL)
}
else if(_oz(z,15,eJL,tIL,gg)){oNL.wxVkey=3
var cSL=_v()
_(oNL,cSL)
if(_oz(z,16,eJL,tIL,gg)){cSL.wxVkey=1
var oTL=_n('time')
_rz(z,oTL,'time',17,eJL,tIL,gg)
_(cSL,oTL)
var lUL=_n('idlefish-message-trade-notify-card-1666078053373')
_rz(z,lUL,'dxCardItem',18,eJL,tIL,gg)
_(cSL,lUL)
}
else if(_oz(z,19,eJL,tIL,gg)){cSL.wxVkey=2
var aVL=_n('time')
_rz(z,aVL,'time',20,eJL,tIL,gg)
_(cSL,aVL)
var tWL=_n('idlefish-message-server-account-1-1624334332227')
_rz(z,tWL,'dxCardItem',21,eJL,tIL,gg)
_(cSL,tWL)
}
cSL.wxXCkey=1
cSL.wxXCkey=3
cSL.wxXCkey=3
}
oNL.wxXCkey=1
oNL.wxXCkey=3
oNL.wxXCkey=3
oNL.wxXCkey=3
_(bKL,xML)
return bKL
}
lGL.wxXCkey=4
_2z(z,3,aHL,e,s,gg,lGL,'item','index','id')
var oFL=_v()
_(cEL,oFL)
if(_oz(z,22,e,s,gg)){oFL.wxVkey=1
var eXL=_n('load-error')
_rz(z,eXL,'bind:click',23,e,s,gg)
_(oFL,eXL)
}
else if(_oz(z,24,e,s,gg)){oFL.wxVkey=2
var bYL=_n('load-more')
_(oFL,bYL)
}
else{oFL.wxVkey=3
var oZL=_n('no-more')
_(oFL,oZL)
}
oFL.wxXCkey=1
oFL.wxXCkey=3
oFL.wxXCkey=3
oFL.wxXCkey=3
_(cBL,cEL)
}
var x1L=_mz(z,'guide-to-app',['desc',25,'title',1,'visible',2],[],e,s,gg)
_(r,x1L)
cBL.wxXCkey=1
cBL.wxXCkey=3
cBL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/notice-message/index.wxml'] = [$gwx1_XC_36, './sub-package-im/pages/notice-message/index.wxml'];else __wxAppCode__['sub-package-im/pages/notice-message/index.wxml'] = $gwx1_XC_36( './sub-package-im/pages/notice-message/index.wxml' );
	;__wxRoute = "sub-package-im/pages/notice-message/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/pages/notice-message/index.js";define("sub-package-im/pages/notice-message/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[1592],{VZot:function(t,s,e){var o,i=e("pkFB"),a=e("3+UJ");!function(t){t.SystemMessage="SystemMessage",t.InteractMessage="InteractMessage"}(o||(o={})),Page({pageName:function(){var t;return(null===(t=this.options.type)||void 0===t?void 0:t.toLowerCase())===o.SystemMessage.toLowerCase()?"Page_xyMiniSystemMessage":"Page_xyMiniInteractMessage"},data:{title:"",sid:"",messages:new Array,hasMore:!0,loadError:!1,showNotSupportGuide:!1},onLoad:function(t){var s,e;if(wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),(null===(s=t.type)||void 0===s?void 0:s.toLowerCase())===o.SystemMessage.toLowerCase()?this.setData({title:"通知消息"}):(null===(e=t.type)||void 0===e?void 0:e.toLowerCase())===o.InteractMessage.toLowerCase()&&this.setData({title:"互动消息"}),t.sid){this.data.sid=t.sid,i.ZP.session.readed(this.data.sid);var a=i.ZP.chatMsg.get(this.data.sid).map(this.format);this.setData({messages:a}),a.length<10&&this.loadMore(),i.ZP.on(i.eJ,this.didMsgUpdate),i.ZP.on(i.Nj,this.didMsgPush)}else this.setData({hasMore:!1})},onUnload:function(){i.ZP.off(i.eJ,this.didMsgUpdate),i.ZP.off(i.Nj,this.didMsgPush)},onShow:function(){i.ZP.on(i.YB,this.showNotSupportGuide),a.ap.expReportWithAutoPrefix("")},onHide:function(){i.ZP.off(i.YB,this.showNotSupportGuide)},showNotSupportGuide:function(t){this.setData({showNotSupportGuide:!0})},onReachBottom:function(){this.loadMore()},format:function(t){return(null==t?void 0:t.ts)&&(t.time=(0,a.vW)(t.ts)),t},loadMore:function(){var t=this;if(this.data.hasMore)try{i.ZP.chatMsg.pull(this.data.sid).then((function(s){t.setData({hasMore:s.hasMore,loadError:!1})})).catch((function(){t.setData({loadError:!0})}))}catch(t){this.setData({loadError:!0})}},didMsgPush:function(t){this.didMsgUpdate(t);var s=getCurrentPages();s[s.length-1].route===this.route&&i.ZP.session.readed(this.data.sid)},didMsgUpdate:function(t){var s=t.sessionId,e=t.messages;t.hasMore,s===this.data.sid&&e&&this.setData({messages:e.map(this.format)})},onItemAppear:function(t){var s,e,o=t.currentTarget.dataset.item;a.ap.expReportWithAutoPrefix("MsgCard",{msg_id:o.id,session_id:null===(s=o.sessionInfo)||void 0===s?void 0:s.id,session_type:null===(e=o.sessionInfo)||void 0===e?void 0:e.type})},onTap:function(t){var s,e,o=t.currentTarget.dataset.item;a.ap.expReportWithAutoPrefix("MsgCard",{msg_id:o.id,session_id:null===(s=o.sessionInfo)||void 0===s?void 0:s.id,session_type:null===(e=o.sessionInfo)||void 0===e?void 0:e.type})}})}},function(t){t.O(0,[9986,2993],(function(){return"VZot",t(t.s="VZot")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-im/pages/notice-message/index.js'});require("sub-package-im/pages/notice-message/index.js");