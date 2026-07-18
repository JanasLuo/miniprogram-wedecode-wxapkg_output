$gwx0_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_39 || [];
function gz$gwx0_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_39=true;
var x=['./subPackages/setting/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_39_1()
var fQJ=e_[x[0]].i
_ai(fQJ,x[1],e_,x[0],1,1)
var cRJ=_v()
_(r,cRJ)
var hSJ=_oz(z,1,e,s,gg)
var oTJ=_gd(x[0],hSJ,e_,d_)
if(oTJ){
var cUJ=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cRJ.wxXCkey=3
oTJ(cUJ,cUJ,cRJ,gg)
gg.f=cur_globalf
}
else _w(hSJ,x[0],2,14)
fQJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/setting/index.wxml'] = [$gwx0_XC_39, './subPackages/setting/index.wxml'];else __wxAppCode__['subPackages/setting/index.wxml'] = $gwx0_XC_39( './subPackages/setting/index.wxml' );
	;__wxRoute = "subPackages/setting/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/setting/index.js";define("subPackages/setting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[9656],{93:function(t,i,s){var r=s(6073),c=s(6499),o=s(6540),a=s(118),u=s(758),l=s.n(u),f=s(701),x=s(8185),p=s.n(x),g=s(8068),m=s(5405),h=s(2626),d=s.n(h),b=s(513),v=s.n(b),k=s(4848),q="".concat(p().spmA,".setting");Page((0,r.createPageConfig)((function(){var t=(0,o.useState)(!1),i=n(t,2),s=i[0],r=i[1],x=(0,o.useState)(""),p=n(x,2),h=p[0],b=p[1],S=function(){r(!0),m.M.certificationStatus().then((function(e){var t=n(e,2),i=(t[0],t[1]);!0===(null==i?void 0:i.verification)?b("已认证"):b("未认证")})).catch((function(e){b("未认证")}))};(0,u.useDidShow)((0,c.A)(e().mark((function n(){var t;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return b(""),r(!1),e.next=3,d().isLogin();case 3:if(!e.sent){e.next=8;break}S(),e.next=13;break;case 8:return e.next=10,d().login();case 10:t=e.sent,t.success?S():f.A.showToast({title:"登录失败请重试~",icon:"none"});case 13:case"end":return e.stop()}}),n)}))));return(0,k.jsxs)(a.Ss,{className:"setting-container",children:[(0,k.jsx)(a.Ss,{className:"setting-list",children:(0,k.jsxs)(a.Ss,{className:"setting-list-item",onClick:function(){s&&v().navTo("https://m.damai.cn/damai/mine/certificate/index.html",{spm:q},{needLogin:!0})},children:[(0,k.jsx)(a.Ss,{className:"item-left",children:"实名认证"}),(0,k.jsxs)(a.Ss,{className:"item-right",children:[h,(0,k.jsx)(g.A,{style:{color:"#b6b6b6"}})]})]})}),(0,k.jsx)(a.Ss,{className:"setting-logout-wrap",onClick:function(){l().showModal({title:"提示信息",content:"您确定要退出登录吗？",success:function(e){e.confirm&&d().logout().then((function(){l().navigateBack()})).catch((function(e){}))}})},children:(0,k.jsx)(a.Ss,{className:"setting-logout-box",children:"退出登录"})})]})}),"subPackages/setting/index",{root:{cn:[]}},{}||{}))},9001:function(e){e.exports=require("../../common/config")},8273:function(e){e.exports=require("../../global_data")},2557:function(e){e.exports=require("../../lib/fetch/Client")},8022:function(e){e.exports=require("../../lib/fetch/index")},2626:function(e){e.exports=require("../../lib/login/login")},513:function(e){e.exports=require("../../lib/router/index")},8185:function(e){e.exports=require("../../lib/track/Tracker")},797:function(e){e.exports=require("../../utils/util")},2208:function(e){e.exports=require("../../alita_node/@ali/aplus_universal/aplus_universal.js")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=93,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/setting/index.js'});require("subPackages/setting/index.js");