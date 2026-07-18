$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./pages/want2see/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var c1D=e_[x[0]].i
_ai(c1D,x[1],e_,x[0],1,1)
var o2D=_v()
_(r,o2D)
var l3D=_oz(z,1,e,s,gg)
var a4D=_gd(x[0],l3D,e_,d_)
if(a4D){
var t5D=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o2D.wxXCkey=3
a4D(t5D,t5D,o2D,gg)
gg.f=cur_globalf
}
else _w(l3D,x[0],2,14)
c1D.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/want2see/index.wxml'] = [$gwx_XC_22, './pages/want2see/index.wxml'];else __wxAppCode__['pages/want2see/index.wxml'] = $gwx_XC_22( './pages/want2see/index.wxml' );
	;__wxRoute = "pages/want2see/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/want2see/index.js";define("pages/want2see/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/toConsumableArray"),n=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4268],{4115:function(r,a,s){var c=s(6073),o=s(6499),i=s(758),u=s.n(i),l=s(6540),f=s(513),p=s.n(f),h=s(8185),g=s.n(h),x=s(2626),d=s.n(x),v=require("../../pages/want2see/service/fetch/getWant2CList"),m=require("../../pages/want2see/service/fetch/updateItemStatus"),b=require("../../pages/want2see/service/adapter"),S=s(6325),w=s(4412),N=s(118),k=s(2420),C=s.n(k),j=s(4848),T=function(e){var t=e.children,r=e.onClick,a=(0,l.useState)(0),s=n(a,2),c=s[0],o=s[1],i=(0,l.useRef)(),u=(0,l.useRef)();return(0,j.jsxs)(N.Ss,{style:{position:"relative",overflow:"hidden",display:"flex",flexDirection:"row"},children:[(0,j.jsx)(N.Ss,{style:{transform:"translateX(".concat(c,"px)"),position:"relative",zIndex:1,backgroundColor:"#FFFFFF",height:"100%",width:"100%"},onTouchStart:(0,l.useCallback)((function(e){i.current=[e.touches[0].pageX,e.touches[0].pageY],o((function(e){return u.current=e,e}))}),[]),onTouchMove:(0,l.useCallback)((function(e){if(i.current&&Math.abs(e.touches[0].pageX-i.current[0])>Math.abs(e.touches[0].pageY-i.current[1])){var t=e.touches[0].pageX-i.current[0]+u.current;t=Math.min(Math.max(t,-66),0),o(t)}else i.current=void 0,o((function(e){return e<=-33?-66:0}))}),[]),onTouchEnd:(0,l.useCallback)((function(e){i.current=void 0,o((function(e){return e<=-33?-66:0}))}),[]),children:t}),(0,j.jsx)(N.Ss,{style:{width:"66px"},className:"delete-btn",onClick:r,children:"删除"})]})},y=function(e){var t=e.onClick,n=e.buttonText;return(0,j.jsxs)(N.Ss,{className:"empty-view-container",children:[(0,j.jsx)(N.Ss,{className:"logo"}),(0,j.jsx)(N.Ss,{className:"slogan",children:"买票上大麦"}),(0,j.jsx)(N.Ss,{className:"subtitle",children:"官方渠道票源 现场演出等你哦"}),(0,j.jsx)(N.Ss,{className:"find-more",onClick:t,children:n})]})},q=function(){var r=(0,l.useState)([]),a=n(r,2),s=a[0],c=a[1],f=(0,l.useState)(!0),h=n(f,2),x=h[0],k=h[1],q=(0,l.useRef)({pageNo:1,pageSize:15,hasNext:!1}),P=(0,l.useState)(!0),R=n(P,2),A=R[0],F=R[1],I=function(){var e={pageSize:q.current.pageSize,pageNo:q.current.pageNo,type:4};k(!0),(0,v.getWant2CList)(e).then((function(e){var n=e.data,r=e.hasNext;e.pageNo;k(!1),u().stopPullDownRefresh(),c((function(e){return[].concat(t(1===q.current.pageNo?[]:e),t((0,b.formatWant2CList)(n)))})),r&&(q.current.pageNo+=1),q.current.hasNext=r})).catch((function(e){"FAIL_SYS_SESSION_EXPIRED"===e.code&&(k(!1),F(!1))}))};return(0,l.useEffect)((function(){var t=p().getTabParams("/pages/want2see/index"),n="".concat(g().spmA,".").concat("favorite",".0.0");g().sendPageEvent(n,"想看",t),(0,o.A)(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d().isLogin();case 2:n=e.sent,c([]),q.current.pageNo=1,n?(F(!0),I()):F(!1);case 4:case"end":return e.stop()}}),t)})))()}),[]),(0,i.usePullDownRefresh)((function(){(0,o.A)(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d().isLogin();case 2:n=e.sent,c([]),q.current.pageNo=1,n?(F(!0),I()):F(!1);case 4:case"end":return e.stop()}}),t)})))()})),(0,i.useReachBottom)((function(){q.current.hasNext&&I()})),(0,j.jsx)(N.Ss,{children:A?s.length>0?s.map((function(e,n){return(0,j.jsx)(T,{onClick:function(){var r={operateType:0,targetId:e.id,targetType:e.type};(0,m.removeWant2SeeItem)(r).then((function(e){0==+e.status&&c((function(e){return e.splice(n,1),t(e)}))})).catch((function(e){}))},children:(0,j.jsx)(N.Ss,{onClick:function(){C()(e.id,e.type,{item:e})},children:(0,j.jsx)(S.A,{data:(0,w.G)(e)})})},e.id)})):!x&&(0,j.jsx)(y,{buttonText:"去找更多演出",onClick:function(){p().navTo("/pages/home/index")}}):(0,j.jsx)(y,{buttonText:"登录",onClick:function(){d().login().then((function(e){e.success&&(F(!0),I())}))}})})};Page((0,c.createPageConfig)(q,"pages/want2see/index",{root:{cn:[]}},{navigationBarTitleText:"想看",enablePullDownRefresh:!0}||{}))},2626:function(e){e.exports=require("../../lib/login/login")},513:function(e){e.exports=require("../../lib/router/index")},8185:function(e){e.exports=require("../../lib/track/Tracker")},2420:function(e){e.exports=require("../../utils/gotoPerformPage")}},function(e){e.O(0,[6907,8096,2076],(function(){return t=4115,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/want2see/index.js'});require("pages/want2see/index.js");