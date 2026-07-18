$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleAudio']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleVideo']])
Z([[2,'==='],[[7],[3,'mode']],[1,'multi']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./components/rtcview/Invite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var tKC=_n('view')
_rz(z,tKC,'class',0,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,1,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,2,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(tKC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
oNC.wxXCkey=1
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/rtcview/Invite.wxml'] = [$gwx_XC_6, './components/rtcview/Invite.wxml'];else __wxAppCode__['components/rtcview/Invite.wxml'] = $gwx_XC_6( './components/rtcview/Invite.wxml' );
	;__wxRoute = "components/rtcview/Invite";__wxRouteBegin = true;__wxAppCurrentFile__="components/rtcview/Invite.js";define("components/rtcview/Invite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/defineProperty"),i=require("./_constants");Component({properties:{mode:String,clientid:String,inviteInfos:Object,avatar:String,invitee:Object,users:Array},data:{inviteTimer:null,inviteTimerCount:0,defaultAvatar:"./svgs/default-avatar.svg"},lifetimes:{attached:function(){var t=this;this._playRings(),this.data.inviteTimer=setInterval((function(){var e=t.data.inviteTimerCount+1;t.setData({inviteTimerCount:e}),60<t.data.inviteTimerCount&&(t.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.INVITE_PAGE_TIMEOUT,{},{bubbles:!0}),t._cleanInviteTimer())}),1e3)},detached:function(){this._stopRings(),this._cleanInviteTimer(),this.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.INVITING_PAGE_DETACHED,{},{bubbles:!0})}},methods:{dataSetter:function(t,e){this.setData(n({},t,e))},_cleanInviteTimer:function(){clearInterval(this.data.inviteTimer),this.setData({inviteTimer:null,inviteTimerCount:0})},_tapReject:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.INVITE_PAGE_TAPREJECT,{},{bubbles:!0});case 1:case"end":return t.stop()}}),e)})))()},_tapAccept:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.INVITE_PAGE_TAPACCEPT,{},{bubbles:!0});case 1:case"end":return t.stop()}}),e)})))()},_tapSwitchToAudio:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.SWITCHTO_AUDIO,{},{bubbles:!0});case 1:case"end":return t.stop()}}),e)})))()},_playRings:function(){null==this._innerAudioContext&&(this._innerAudioContext=wx.createInnerAudioContext(),this._innerAudioContext.autoplay=!1,this._innerAudioContext.loop=!0,this._innerAudioContext.src="https://storage.jd.com/liverecord/inviting.mp3",this._innerAudioContext.play(),this._innerAudioContext.onPlay((function(){})))},_stopRings:function(){null!=this._innerAudioContext&&(this._innerAudioContext.stop(),this._innerAudioContext.src=null,this._innerAudioContext=null)}}});
},{isPage:false,isComponent:true,currentFile:'components/rtcview/Invite.js'});require("components/rtcview/Invite.js");