$gwx10_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_54 || [];
function gz$gwx10_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'transparent'])
Z(z[0])
Z([3,'兴趣爱好'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_54=true;
var x=['./tool-package/pages/i-hobby/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_54_1()
var t7P=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,t7P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-hobby/index.wxml'] = [$gwx10_XC_54, './tool-package/pages/i-hobby/index.wxml'];else __wxAppCode__['tool-package/pages/i-hobby/index.wxml'] = $gwx10_XC_54( './tool-package/pages/i-hobby/index.wxml' );
	;__wxRoute = "tool-package/pages/i-hobby/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/i-hobby/index.js";define("tool-package/pages/i-hobby/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../requests/request")),o=i(require("../../../service/user"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{},onLoad:function(e){this.getHobbyList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},clickSave:(e=r(n().mark((function e(){var t,r,i,s,c,u,l;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=o.default.getUser()){e.next=4;break}return o.default.authorizelogin(),e.abrupt("return");case 4:return r=this.data.list,i=r.filter((function(e){return e.checked})),s=i.map((function(e){return e.tagid})),e.prev=7,c={_appid:"minipro",_nosignparams:"_v,_appid",uc_ticket:t.session,tagIds:s.join(",")},e.next=11,a.default.saveHobby({data:c});case 11:if(u=e.sent,console.log(u),0==u.returncode){e.next=15;break}throw u;case 15:wx.showToast({title:"保存成功",icon:"none",duration:1e3}),(l=getCurrentPages())[l.length-2]._saveHobbyState=!0,setTimeout((function(){wx.navigateBack({delta:1})}),1e3),e.next=26;break;case 22:e.prev=22,e.t0=e.catch(7),console.log(e.t0),wx.showToast({title:"保存失败",icon:"none"});case 26:case"end":return e.stop()}}),e,this,[[7,22]])}))),function(){return e.apply(this,arguments)}),getHobbyList:function(e){var t=this;return r(n().mark((function e(){var r,o,i;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={_appid:"test"},e.prev=1,e.next=4,a.default.getHobbyList({data:r});case 4:if(o=e.sent,console.log(o),0==o.returncode){e.next=8;break}throw o;case 8:i=o.result.taglist,t.setData({list:i}),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(1),console.log(e.t0);case 15:case"end":return e.stop()}}),e,null,[[1,12]])})))()},selectHobby:function(e){var n=this,r=e.currentTarget.dataset.index,a=this.data.list,o="list[".concat(r,"].checked");this.setData(t({},o,!a[r].checked),(function(){if(a.map((function(e){return e.checked})).filter((function(e){return e})).length>10)return n.setData(t({},o,!1)),void wx.showToast({title:"最多只能选择10个兴趣哦!",icon:"none"})}))}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/i-hobby/index.js'});require("tool-package/pages/i-hobby/index.js");