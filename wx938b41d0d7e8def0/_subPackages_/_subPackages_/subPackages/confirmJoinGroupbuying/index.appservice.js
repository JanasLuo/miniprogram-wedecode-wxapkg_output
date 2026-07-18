$gwx0_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_9 || [];
function gz$gwx0_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_9=true;
var x=['./subPackages/confirmJoinGroupbuying/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_9_1()
var aJC=e_[x[0]].i
_ai(aJC,x[1],e_,x[0],1,1)
var tKC=_v()
_(r,tKC)
var eLC=_oz(z,1,e,s,gg)
var bMC=_gd(x[0],eLC,e_,d_)
if(bMC){
var oNC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
tKC.wxXCkey=3
bMC(oNC,oNC,tKC,gg)
gg.f=cur_globalf
}
else _w(eLC,x[0],2,14)
aJC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/confirmJoinGroupbuying/index.wxml'] = [$gwx0_XC_9, './subPackages/confirmJoinGroupbuying/index.wxml'];else __wxAppCode__['subPackages/confirmJoinGroupbuying/index.wxml'] = $gwx0_XC_9( './subPackages/confirmJoinGroupbuying/index.wxml' );
	;__wxRoute = "subPackages/confirmJoinGroupbuying/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/confirmJoinGroupbuying/index.js";define("subPackages/confirmJoinGroupbuying/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray"),n=require("../../@babel/runtime/helpers/regeneratorRuntime");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[1839],{2622:function(t,r,s){var i=s(6073),a=s(6499),o=s(6540),c=s(758),u=s.n(c),l=s(118),f=s(4595);function d(e){var n=e.utm||"",t=e.sqm||"",r={};if(null!=e&&e.args){var s=decodeURIComponent(null==e?void 0:e.args);r=JSON.parse(s)}return(0,f.A)({utm:n,sqm:t},r)}var p=s(2626),m=s.n(p),v={api:"mtop.damai.wireless.follow.relation.update",v:"1.2",method:"GET",data:{}},x={api:"mtop.film.MtopSnatchAPI.subscribeSnatchStart",v:"1.0",method:"GET",data:{}},b=s(2953),g=s(8273),h=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new b.p((0,f.A)((0,f.A)({platform:(0,g.get)("platformValue")},v),e)).create()},S=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new b.p((0,f.A)((0,f.A)({platform:(0,g.get)("platformValue")},x),e)).create()},w=function(e,n){return new Promise((function(n){I({templateIds:e.acceptTmpIds.join(","),startTime:Date.now(),ruleId:null==e?void 0:e.ruleId}).then((function(e){e.returnValue?(u().showToast({title:"已添加提醒",icon:"none"}),n({subscribeSuc:!0})):n({subscribeSuc:!1})})).catch((function(e){var t=e.message,r=void 0===t?"订阅失败，请稍后再试":t;u().showToast({title:r,icon:"none"}),n({subscribeSuc:!1})}))}))},I=function(n){return new Promise((function(t,r){S(n).then((function(n){var s=e(n,2),i=s[0],a=s[1];i?r(i):t(a)})).catch((function(e){r(e)}))}))},j=function(e,t,r){var s=e.templateIds.split(","),i=!0;return new Promise((function(o){setTimeout((function(){i&&r&&t(!0),i||r||t(!1),i=!0}),1e3);var c=function(){r&&t(!1),i=!1,o({reject:!0})};u().requestSubscribeMessage({tmplIds:s,success:function(){var t=(0,a.A)(n().mark((function t(a){var l,d,p;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(r&&(i=!1),l=(s||[]).filter((function(e){return"accept"==a[e]})),d=function(){w((0,f.A)({acceptTmpIds:l},e),r).then((function(e){o(e)}))},!(l&&l.length>0)){n.next=19;break}return n.next=5,m().isLogin();case 5:if(!n.sent){n.next=10;break}d(),n.next=17;break;case 10:return n.next=12,m().login();case 12:if(p=n.sent,p.success){n.next=16;break}return n.abrupt("return",(u().showToast({title:"登录失败，请登录后重试",icon:"none"}),void o({subscribeSuc:!1})));case 16:d();case 17:n.next=20;break;case 19:c();case 20:case"end":return n.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}(),fail:function(e){e.errCode&&c()}})}))},T=s(5167),k=s(6942),N=s.n(k),C=s(4848),y=function(e){var n=e.confirm,t=void 0===n?function(){}:n,r=e.wantSee,s=void 0===r?function(){}:r,i=e.wantSeeStatus,a=e.flowDetail;return(0,C.jsxs)(l.Ss,{className:N()("confirmHelps",{dianyin:"SHOW"!==(null==a?void 0:a.buType)}),children:[(0,C.jsx)(l.Ss,{className:"confirmHelpsTitle",children:(null==a?void 0:a.joinTitle)||"帮我助力"}),(0,C.jsxs)(l.Ss,{className:"confirmHelpsUserInfo",children:[(0,C.jsx)(l.Ss,{className:"userInfoIcon",style:{backgroundImage:"url(".concat((0,T.zp)({url:null==a?void 0:a.userAvatar}),")")}}),(0,C.jsxs)(l.Ss,{className:"userInfoContent",children:[(0,C.jsxs)(l.EY,{children:[null==a?void 0:a.userNick,"："]}),(null==a?void 0:a.joinSubTitle)||"帮我助力一下，送我去现场！谢啦～"]})]}),(0,C.jsxs)(l.Ss,{className:"confirmHelpsBtn",children:[(0,C.jsx)(l.Ss,{className:"refuse",onClick:function(){var e="/pages/webview/index?url=".concat(encodeURIComponent(null==a?void 0:a.indexUrl));u().redirectTo({url:e})},children:"狠心拒绝"}),(0,C.jsx)(l.Ss,{className:"ok",onClick:t,children:(null==a?void 0:a.joinBtn)||"确认入团"})]}),"SHOW"===(null==a?void 0:a.buType)&&(null==a?void 0:a.showIds)&&(0,C.jsxs)(l.Ss,{className:"confirmHelpsWantSee",onClick:s,children:[(0,C.jsx)(l.Ss,{className:N()("wantSeeIcon",{wantSeeIconTrue:i})}),(0,C.jsx)(l.Ss,{className:"wantSeeText",children:"同步标记想看"})]})]})},A=function(){var t=(0,c.useRouter)(),r=(0,o.useMemo)((function(){return d(null==t?void 0:t.params)}),[null==t?void 0:t.params]),s=(0,o.useState)(!0),i=e(s,2),f=i[0],p=i[1],m=(0,o.useState)(!1),v=e(m,2),x=v[0],b=v[1],g=function(){var t=(0,a.A)(n().mark((function t(){var s,i,a,o;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=r.showIds,n.next=3,h({operateType:1,targetId:s,targetType:7});case 3:i=n.sent,a=e(i,2),null!=(o=a[1])&&o.success&&p(!!Number(null==o?void 0:o.status));case 7:case"end":return n.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),S=function(){var e=(0,a.A)(n().mark((function e(){var t,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return b(!0),e.next=3,j({templateIds:r.templateIds,ruleId:null==r?void 0:r.ruleId},(function(){}),!1);case 3:b(!1),f&&g(),t="".concat(null==r?void 0:r.currentPageUrl,"&confirmHelps=true"),s="/pages/webview/index?url=".concat(encodeURIComponent(t)),u().redirectTo({url:s});case 7:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}();return(0,o.useEffect)((function(){return function(){p(!0)}}),[]),(0,C.jsxs)(l.Ss,{className:"confirm-join-container",children:[(0,C.jsx)(l.Ss,{className:"container-dialogbg"}),(0,C.jsx)(l.Ss,{className:"container-dialogmask",onClick:function(){}}),x&&(0,C.jsx)(l.Ss,{className:"container-customTips",style:{backgroundImage:"url(".concat("https://gw.alicdn.com/imgextra/i4/O1CN01CjPbeP1OAcIQ2RfV8_!!6000000001665-2-tps-1000-460.png",")")}}),(0,C.jsx)(l.Ss,{className:"container-dialogbox",children:(0,C.jsx)(y,{flowDetail:r,wantSeeStatus:f,confirm:S,wantSee:function(){p(!f)}})})]})};Page((0,i.createPageConfig)(A,"subPackages/confirmJoinGroupbuying/index",{root:{cn:[]}},{navigationBarTitleText:"活动详情",navigationBarBackgroundColor:"#FFFFFF",navigationBarTextStyle:"black"}||{}))},9001:function(e){e.exports=require("../../common/config")},8273:function(e){e.exports=require("../../global_data")},2557:function(e){e.exports=require("../../lib/fetch/Client")},8022:function(e){e.exports=require("../../lib/fetch/index")},2626:function(e){e.exports=require("../../lib/login/login")},797:function(e){e.exports=require("../../utils/util")},2208:function(e){e.exports=require("../../alita_node/@ali/aplus_universal/aplus_universal.js")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=2622,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/confirmJoinGroupbuying/index.js'});require("subPackages/confirmJoinGroupbuying/index.js");