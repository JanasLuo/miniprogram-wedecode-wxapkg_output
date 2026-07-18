$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./pages/ahl/share.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var t7B=e_[x[0]].i
_ai(t7B,x[1],e_,x[0],1,1)
var e8B=_v()
_(r,e8B)
var b9B=_oz(z,1,e,s,gg)
var o0B=_gd(x[0],b9B,e_,d_)
if(o0B){
var xAC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e8B.wxXCkey=3
o0B(xAC,xAC,e8B,gg)
gg.f=cur_globalf
}
else _w(b9B,x[0],2,14)
t7B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ahl/share.wxml'] = [$gwx_XC_10, './pages/ahl/share.wxml'];else __wxAppCode__['pages/ahl/share.wxml'] = $gwx_XC_10( './pages/ahl/share.wxml' );
	;__wxRoute = "pages/ahl/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ahl/share.js";define("pages/ahl/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.webpackJsonp=wx.webpackJsonp||[]).push([["pages/ahl/share"],{"./node_modules/@antmjs/vantui/es/share-sheet/index.js":
/*!*************************************************************!*\
  !*** ./node_modules/@antmjs/vantui/es/share-sheet/index.js ***!
  \*************************************************************/function(e,s,t){var n=t(/*! @swc/helpers/_/_object_spread */"./node_modules/@swc/helpers/esm/_object_spread.js"),a=t(/*! @swc/helpers/_/_object_spread_props */"./node_modules/@swc/helpers/esm/_object_spread_props.js"),o=t(/*! @swc/helpers/_/_object_without_properties */"./node_modules/@swc/helpers/esm/_object_without_properties.js"),l=t(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime"),r=t(/*! @tarojs/components */"./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js"),i=t(/*! react */"webpack/container/remote/react"),c=t(/*! ./wxs */"./node_modules/@antmjs/vantui/es/share-sheet/wxs.js"),d=t(/*! ./options */"./node_modules/@antmjs/vantui/es/share-sheet/options.js"),u=t(/*! ./../popup */"./node_modules/@antmjs/vantui/es/popup/index.js");s.default=function(e){const{show:s,duration:t=300,closeOnClickOverlay:p=!0,safeAreaInsetBottom:h=!0,overlay:m=!0,zIndex:x,overlayStyle:w,title:_,cancelText:f="取消",description:j,options:v=[],renderDescription:b,renderTitle:g,onClickOverlay:k,onSelect:N,onClose:y,onCancel:C}=e,S=(0,o._)(e,["show","duration","closeOnClickOverlay","safeAreaInsetBottom","overlay","zIndex","overlayStyle","title","cancelText","description","options","renderDescription","renderTitle","onClickOverlay","onSelect","onClose","onCancel"]),V=(0,i.useCallback)(()=>{null==k||k()},[k]),A=(0,i.useCallback)(e=>{null==N||N({detail:e})},[N]),I=(0,i.useCallback)(()=>{null==y||y()},[y]),O=(0,i.useCallback)(()=>{null==y||y(),null==C||C()},[C,y]);return(0,l.jsxs)(u.default,(0,a._)((0,n._)({round:!0,className:"van-share-sheet",show:s,position:"bottom",overlay:m,duration:t,zIndex:x,overlayStyle:w,closeOnClickOverlay:p,safeAreaInsetBottom:h,onClose:I,onClickOverlay:V},S),{children:[(0,l.jsxs)(r.View,{className:"van-share-sheet__header",children:[(0,l.jsx)(r.View,{className:"van-share-sheet__title",children:g}),_&&(0,l.jsx)(r.View,{className:"van-share-sheet__title",children:_}),(0,l.jsx)(r.View,{className:"van-share-sheet__description",children:b}),j&&(0,l.jsx)(r.View,{className:"van-share-sheet__description",children:j})]}),c.isMulti(v)?(0,l.jsx)(l.Fragment,{children:v.map((e,s)=>(0,l.jsx)(d.default,{showBorder:0!==s,options:e,onSelect:A},s))}):(0,l.jsx)(d.default,{options:v,onSelect:A}),(0,l.jsx)(r.Button,{className:"van-share-sheet__cancel",onClick:O,children:f})]}))}},"./node_modules/@antmjs/vantui/es/share-sheet/options.js":
/*!***************************************************************!*\
  !*** ./node_modules/@antmjs/vantui/es/share-sheet/options.js ***!
  \***************************************************************/function(e,s,t){t.d(s,{default:function(){return r}});var n=t(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime"),a=t(/*! @tarojs/components */"./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js"),o=t(/*! ../wxs/utils */"./node_modules/@antmjs/vantui/es/wxs/utils.js"),l=t(/*! ./wxs */"./node_modules/@antmjs/vantui/es/share-sheet/wxs.js");function r(e){const{showBorder:s,onSelect:t,options:r}=e;return(0,n.jsx)(a.View,{className:o.bem("share-sheet__options",{border:s}),children:r.map((e,s)=>(0,n.jsx)(a.View,{className:"van-share-sheet__option",onClick:()=>null==t?void 0:t(e,s),children:(0,n.jsxs)(a.Button,{className:"van-share-sheet__button","open-type":e.openType||"",children:[e.renderIcon?e.renderIcon:(0,n.jsx)(a.Image,{src:l.getIconURL(e.icon),className:"van-share-sheet__icon"}),e.name&&(0,n.jsx)(a.View,{className:"van-share-sheet__name",children:e.name}),e.description&&(0,n.jsx)(a.View,{className:"van-share-sheet__option-description",children:e.description})]})},s))})}},"./node_modules/@antmjs/vantui/es/share-sheet/wxs.js":
/*!***********************************************************!*\
  !*** ./node_modules/@antmjs/vantui/es/share-sheet/wxs.js ***!
  \***********************************************************/function(e,s,t){function n(e){return null!=e&&null!=e[0]&&(Array.isArray(e)&&Array.isArray(e[0]))}t.d(s,{getIconURL:function(){return o},isMulti:function(){return n}});const a=["qq","link","weibo","wechat","poster","qrcode","weapp-qrcode","wechat-moments"];function o(e){return-1!==a.indexOf(e)?"https://img.yzcdn.cn/vant/share-sheet-"+e+".png":e}},"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/ahl/share.tsx":
/*!**********************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/ahl/share.tsx ***!
  \**********************************************************************************************************************************************************************************************/function(e,s,t){var n=t(/*! @antmjs/vantui/es/share-sheet */"./node_modules/@antmjs/vantui/es/share-sheet/index.js"),a=t(/*! ./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/slicedToArray.js */"./node_modules/babel-preset-taro/node_modules/@babel/runtime/helpers/esm/slicedToArray.js"),o=t(/*! @tarojs/taro */"webpack/container/remote/@tarojs/taro"),l=t.n(o),r=t(/*! @tarojs/components */"./node_modules/@tarojs/plugin-platform-weapp/dist/components-react.js"),i=t(/*! react */"webpack/container/remote/react"),c=t(/*! @utils */"./src/utils/index.ts"),d=t(/*! @pages/ahl/common */"./src/pages/ahl/common.ts"),u=t(/*! @components/GlobalProvider */"./src/components/GlobalProvider/index.tsx"),p=t(/*! react/jsx-runtime */"webpack/container/remote/react/jsx-runtime");s.default=function(){var e=(0,i.useState)(),s=(0,a.default)(e,2),t=s[0],h=s[1],m=(0,i.useState)(!1),x=(0,a.default)(m,2),w=x[0],_=x[1],f=(0,i.useState)(null),j=(0,a.default)(f,2),v=j[0],b=j[1];(0,o.useShareAppMessage)((function(){return{}})),(0,o.useLoad)((function(e){var s=Object.assign({},e);for(var t in s.page_title||l().navigateBack(),s)s[t]=decodeURIComponent(s[t]);l().setNavigationBarTitle({title:s.page_title}),s.share_link=(0,d.convertSharePath)(s.share_link),s.is_saved&&b([{name:"微信",icon:"wechat",openType:"share"},{name:"分享海报",icon:"poster"}]),console.log("share options:",s),h(s)}));return(0,p.jsx)(u.default,{className:"fixed top-0 left-0 right-0 bottom-0 overflow-hidden",setShareInfo:function(){return{title:(null==t?void 0:t.share_title)||"",path:(null==t?void 0:t.share_link)||"",imageUrl:(null==t?void 0:t.share_pic)||""}},children:(0,p.jsxs)(r.View,{className:"ahl-share fixed top-0 left-0 right-0 bottom-0 overflow-hidden",style:{background:"#f5f5f5"},children:[(0,p.jsx)(r.View,{className:"share-wrapper",children:(0,p.jsxs)(r.View,{className:"share-content rounded-24px overflow-hidden",children:[(0,p.jsx)(r.View,{className:"w-full overflow-hidden",children:(0,p.jsx)(r.Image,{className:"w-full",src:(null==t?void 0:t.cover)||"",mode:"widthFix"})}),(null==t?void 0:t.text1)&&(0,p.jsxs)(r.View,{className:"px-24px py-30px rounded-12px bg-as-black_sl_80 min-w-242px min-h-132px max-w-340px absolute bottom-170px left-32px",children:[(0,p.jsx)(r.View,{className:"font-24px text-as-white mb-10px",children:t.text1}),(0,p.jsx)(r.View,{className:"font-24px text-_wn_AAB8C5",children:t.text2}),t.text_time&&(0,p.jsxs)(r.View,{className:"mt-26px font-24px text-_wn_C0DAF2 flex flex-row items-center",children:[(0,p.jsx)(r.Image,{className:"w-30px h-30px",src:(0,c.ossPath)("ahl/icon-clock.png")}),(0,p.jsx)(r.Text,{className:"ml-6px",children:t.text_time})]})]})]})}),(0,p.jsx)(r.View,{className:"bottom-button w-full h-170px bg-as-white absolute bottom-0 left-0",children:null!=t&&t.is_saved?(0,p.jsx)(r.View,{className:"w-576px h-80px rounded-40px bg-_wn_A1C8EC mx-auto mt-44px text-as-white font-28px flex items-center justify-center",onClick:function(){_(!0)},children:null==t?void 0:t.button_text}):(0,p.jsxs)(r.View,{className:"w-576px h-80px rounded-40px bg-_wn_A1C8EC mx-auto mt-44px text-as-white font-28px flex items-center justify-center",children:[(0,p.jsx)(r.Button,{className:"w-full h-full opacity-0 absolute top-0 left-0",openType:"share"}),null==t?void 0:t.button_text]})}),(0,p.jsx)(n.default,{show:w,title:"立即分享给好友",options:v,onSelect:function(e){"微信"!==e.detail.name&&null!=t&&t.saved_pic_url&&l().downloadFile({url:t.saved_pic_url,success:function(e){l().showShareImageMenu({path:e.tempFilePath,complete:function(){_(!1)}})}})},onClose:function(){return _(!1)}})]})})}},"./src/pages/ahl/share.tsx":
/*!*********************************!*\
  !*** ./src/pages/ahl/share.tsx ***!
  \*********************************/function(e,s,t){var n=t(/*! @tarojs/runtime */"webpack/container/remote/@tarojs/runtime"),a=t(/*! ../../../node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!../../../node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./share.tsx */"./node_modules/babel-loader/lib/index.js??ruleSet[1].rules[7].use[0]!./node_modules/unplugin/dist/webpack/loaders/transform.js?unpluginName=unocss%3Awebpack!./src/pages/ahl/share.tsx");a.default.enableShareAppMessage=!0;Page((0,n.createPageConfig)(a.default,"pages/ahl/share",{root:{cn:[]}},{enableShareAppMessage:!0}||{})),a.default}},function(e){e.O(0,["taro","vendors","common"],(function(){return s="./src/pages/ahl/share.tsx",e(e.s=s);var s}));e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/ahl/share.js'});require("pages/ahl/share.js");