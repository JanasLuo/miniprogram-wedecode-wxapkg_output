$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'sessionInfo']],[3,'withWho']],[3,'avatarUrl']])
Z([3,'onLongPressd'])
Z([3,'onTap'])
Z([[6],[[7],[3,'sessionInfo']],[3,'isAtTop']])
Z([[6],[[6],[[7],[3,'sessionInfo']],[3,'item']],[3,'picUrl']])
Z([[6],[[6],[[7],[3,'sessionInfo']],[3,'withWho']],[3,'showNick']])
Z([[6],[[7],[3,'sessionInfo']],[3,'abstractKey']])
Z([[6],[[7],[3,'sessionInfo']],[3,'abstractKeyStyle']])
Z([[6],[[7],[3,'sessionInfo']],[3,'abstractContent']])
Z([[6],[[7],[3,'sessionInfo']],[3,'lastMsgTime']])
Z([[6],[[7],[3,'sessionInfo']],[3,'unread']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./pages/chat-list/components/im-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var bSK=_mz(z,'card-template',['avatarUrl',0,'bind:longpress',1,'bind:onTap',1,'isAtTop',2,'itemMainPicUrl',3,'name',4,'redReminder',5,'redReminderStyle',6,'summaryContent',7,'time',8,'unreadNum',9],[],e,s,gg)
_(r,bSK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chat-list/components/im-card/index.wxml'] = [$gwx_XC_42, './pages/chat-list/components/im-card/index.wxml'];else __wxAppCode__['pages/chat-list/components/im-card/index.wxml'] = $gwx_XC_42( './pages/chat-list/components/im-card/index.wxml' );
	;__wxRoute = "pages/chat-list/components/im-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/chat-list/components/im-card/index.js";define("pages/chat-list/components/im-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[5496],{FAa8:function(e,t,o){var n=o("BDsD"),s=o("pkFB"),i=o("3+UJ");Component({properties:{sessionInfo:{type:Object}},methods:{onTap:function(){var e=this.properties.sessionInfo;s.ZP.session.open(e.id).catch((function(e){return(0,i.CF)("会话打开失败，请稍后或者登录后重试")}))},onLongPressd:function(){var e=this.properties.sessionInfo;wx.showActionSheet({itemList:[e.isAtTop?"取消置顶":"置顶","删除"],success:function(t){return(0,n.mG)(this,void 0,void 0,(function(){return(0,n.Jh)(this,(function(o){return 0===t.tapIndex?s.ZP.session.updateTop(e.id,!e.isAtTop).then((function(e){})).catch((function(e){wx.showToast({title:"操作置顶失败～",icon:"none"})})):1==t.tapIndex&&(i.ap.expReportWithAutoPrefix("DeletePop",{session_id:e.id,session_type:e.type}),wx.showModal({title:"确认删除？",success:function(t){t.confirm?(i.ap.clkReportWithAutoPrefix("PopConfirmDelete",{session_id:e.id,session_type:e.type}),s.ZP.session.delete(e.id).then((function(e){})).catch((function(e){wx.showToast({title:"删除失败～",icon:"none"})}))):i.ap.clkReportWithAutoPrefix("PopCancelDelete",{session_id:e.id,session_type:e.type})}})),[2]}))}))}})}}})}},function(e){e.O(0,[9986,2993],(function(){return"FAa8",e(e.s="FAa8")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'pages/chat-list/components/im-card/index.js'});require("pages/chat-list/components/im-card/index.js");