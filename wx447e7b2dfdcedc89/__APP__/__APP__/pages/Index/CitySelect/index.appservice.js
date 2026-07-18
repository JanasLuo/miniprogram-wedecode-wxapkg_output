$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./pages/Index/CitySelect/index.wxml','../../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_v()
_(r,e2)
var b3=_oz(z,1,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],2,14)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/Index/CitySelect/index.wxml'] = [$gwx_XC_3, './pages/Index/CitySelect/index.wxml'];else __wxAppCode__['pages/Index/CitySelect/index.wxml'] = $gwx_XC_3( './pages/Index/CitySelect/index.wxml' );
	;__wxRoute = "pages/Index/CitySelect/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/Index/CitySelect/index.js";define("pages/Index/CitySelect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4268],{36142:function(e,t,n){var i=n(19195),l=n(2678),c=n(50812),r=n(29323),o=n(7534),a=n(69684),s=n(87325),u=n(84260),d=n(23854),m=n(47310),_=n(8977),f=n(94656),p=n(51629),v=n(84295),x=n.n(v),h=n(33656),g=n.n(h),y="index-module__wrapper___nWISo",S="index-module__indexWrapper___tlVyJ",C="index-module__title___Th7bU",L="index-module__name___UzWvI",b="index-module__selectWrapper___GSn7E",I="index-module__selectItem___zURCf",T="index-module__seletItemAction___VnYGI",j=n(19352),N=n(10486),Z=n(11195),w=n(24709),O=n(99517);var W=function(e){var t,n=this,i=e.List,c=e.notice,a=e.mobile,s=(0,o.useRef)(null),u=(0,o.useRef)(null),d=(0,o.useState)(null),h=(0,p.Z)(d,2),W=h[0],A=h[1],E=(0,r.I0)(),G=(0,o.useState)(0),k=(0,p.Z)(G,2),M=k[0],R=k[1],U=(0,o.useState)(""),F=(0,p.Z)(U,2),P=F[0],V=F[1],Q=(0,o.useState)(!0),D=(0,p.Z)(Q,2),Y=D[0],z=D[1],B=(0,o.useState)((null==i||null===(t=i[0])||void 0===t?void 0:t.firstLetter)||"H"),J=(0,p.Z)(B,2),K=J[0],H=J[1],q=(0,o.useState)(null),$=(0,p.Z)(q,2),X=($[0],$[1]);(0,o.useEffect)((function(){var e,t=setTimeout((function(){var t,l=null==i||null===(t=i[(null==i?void 0:i.length)-1])||void 0===t?void 0:t.firstLetter;(0,v.createSelectorQuery)().select("#scrollViewWrapper").boundingClientRect((function(e){s.current=e})).exec(),function(e,t){return new Promise((function(e){(0,v.createSelectorQuery)().selectAll(t).boundingClientRect().exec((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e(t[0])}))}))}(0,".".concat(S)).then((function(e){u.current=e.map((function(e){return{id:e.id.replace("cityselect-",""),top:e.top,height:e.top+e.height}}))})),(e=x().createIntersectionObserver(n,{thresholds:[0]})).relativeTo(".".concat(y)).observe("#cityselect-".concat(l),(function(e){e.intersectionRatio&&X(!0)}))}),0),l=setTimeout((function(){e.disconnect(),z(!1)}),800);return function(){t&&(clearTimeout(t),t=null),l&&(clearTimeout(l),l=null)}}),[i]),(0,v.useUnload)((function(){V("")})),(0,o.useEffect)((function(){ee()}),[]);var ee=function(){var e=(0,f.Z)((0,_.Z)().mark((function e(){var t,n;return(0,_.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(x().getStorageSync(w.Q.LOCATION).isFail){e.next=9;break}return e.next=4,(0,j.k$)();case 4:return t=e.sent,e.next=7,(0,N.o)(E,t);case 7:n=e.sent,A(n);case 9:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),te=(0,o.useMemo)((function(){return null==i?void 0:i.map((function(e){return(0,O.jsx)(l.G7,{id:"cityselect-".concat(e.firstLetter),className:S,children:(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(l.G7,{className:C,id:"list-title-".concat(e.firstLetter),children:String(e.firstLetter).toUpperCase()}),e.cityList.map((function(t){return(0,O.jsx)(l.G7,{id:"list-item-".concat(e.firstLetter,"-").concat(t.id),className:L,onClick:function(){return function(e){var t=e||{},n=t.code,i=t.name,l=x().getStorageSync(w.Q.LOCATION);if(!l.isFail&&W&&null!=l&&l.code&&null!=c&&c.value&&c.value.indexOf("定位显示您在")>-1&&(null==l?void 0:l.code)===n)if(a)E({type:"IndexModal/saveNotice",notice:{value:"",text:"",onClick:function(){}}});else{var r=(0,Z.GK)()[Z.KU.NOT_LOGIN];E({type:"IndexModal/saveNotice",notice:r})}E({type:"globalData/saveLocation",location:{code:n,name:i}}),x().navigateBack()}(t)},children:t.name},t.id)}))]})},e.firstLetter)}))}),[i]);return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(l.pf,{className:y,scrollY:!0!==Y,id:"scrollViewWrapper",showScrollbar:!1,enhanced:!0,fastDeceleration:!0,enablePassive:"true",scrollWithAnimation:!0,onScroll:function(e){if(e&&e.detail){var t,n,l,c=0;null!=s&&s.current&&(c=s.current.top+(null==e||null===(l=e.detail)||void 0===l?void 0:l.scrollTop));var r=[];u.current&&(r=u.current.filter((function(e){return e.top<=c&&e.height>c})));var o=(r[0]||{}).id;H(null!==(t=null!=o?o:null==i?void 0:i[0].firstLetter)&&void 0!==t?t:"H"),R(null==e||null===(n=e.detail)||void 0===n?void 0:n.scrollTop)}},scrollTop:j.at?void 0:M,scrollIntoView:j.at?P:"",children:te}),(0,O.jsx)(l.G7,{className:b,onClick:function(e){if(null!=e&&e.mpEvent){var t=e.mpEvent.target.id;V("cityselect-".concat(t))}},children:null==i?void 0:i.map((function(e){return(0,O.jsx)(l.G7,{id:e.firstLetter,className:g()(I,(0,m.Z)({},T,K===e.firstLetter)),children:String(e.firstLetter).toUpperCase()},e.firstLetter)}))})]})};function A(e){return(0,O.jsx)(O.Fragment,{children:(0,O.jsx)(W,(0,d.Z)({},e))})}var E={pageContent:"index-module__pageContent___TNBeI",selectCityTitle:"index-module__selectCityTitle___Y8dgQ",selectCity:"index-module__selectCity___E5ajj",cityWrap:"index-module__cityWrap___CGPnW",img:"index-module__img___I5d_V",IndexSelect:"index-module__IndexSelect___hKdOj"},G=(0,a.Z)({spmA:u.mZ.ALI_SPORTS,spmB:u.qp.CITY_SELECT,title:"选择城市",bottomWhite:!0})((function(){var e=(0,r.v9)((function(e){var t,n=e.globalData,i=e.IndexModal;return{location:n.location,cityList:i.cityList,notice:i.notice,mobile:null===(t=n.userInfo)||void 0===t?void 0:t.mobile}})),t=e.location,n=e.cityList,i=e.notice,a=e.mobile;(0,s.Z)();var u=(0,r.I0)();return(0,o.useEffect)((function(){u({type:"IndexModal/fetchCityList"})}),[u]),(0,O.jsxs)(c.Z,{className:E.pageContent,children:[(0,O.jsxs)(c.Z,{className:E.content,children:[(0,O.jsx)(c.Z,{className:E.selectCityTitle,children:"已选城市"}),(0,O.jsx)(c.Z,{className:E.selectCity,children:(0,O.jsxs)(c.Z,{className:E.cityWrap,children:[(0,O.jsx)(l.Ee,{className:E.img,webp:!0,mode:"aspectFill",src:"https://gw.alicdn.com/imgextra/i3/O1CN01A4zrTL1Ml8dMDxcuR_!!6000000001474-49-tps-72-72.webp"}),(null==t?void 0:t.name)||"杭州"]})}),(0,O.jsx)(c.Z,{className:E.selectCityTitle,children:"选择城市"})]}),(0,O.jsx)(c.Z,{className:E.IndexSelect,children:(0,O.jsx)(A,{List:n,notice:i,mobile:a})})]})}));G.enableShareTimeline=!0,G.enableShareAppMessage=!0,Page((0,i.createPageConfig)(G,"pages/Index/CitySelect/index",{root:{cn:[]}},{navigationStyle:"custom",enableShareAppMessage:!0,enableShareTimeline:!0,disableScroll:!0}||{}))}},function(e){e.O(0,[2107,1216,8592],(function(){return t=36142,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/Index/CitySelect/index.js'});require("pages/Index/CitySelect/index.js");