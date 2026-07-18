$gwx11_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_35 || [];
function gz$gwx11_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-0']])
Z([[6],[[7],[3,'_d1']],[3,'activeOpacity']])
Z([[7],[3,'_d0']])
Z([[7],[3,'_d2']])
Z([3,'_e0'])
Z([[7],[3,'_s0']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_35=true;
var x=['./gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_35_1()
var bWG=_v()
_(r,bWG)
if(_oz(z,0,e,s,gg)){bWG.wxVkey=1
var oXG=_mz(z,'_hfe_max-button',['__tagId',1,'activeOpacity',1,'className',2,'disabled',3,'onPress',4,'styleSheet',5],[],e,s,gg)
_(bWG,oXG)
}
bWG.wxXCkey=1
bWG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.wxml'] = [$gwx11_XC_35, './gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.wxml'] = $gwx11_XC_35( './gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.js";define("gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../_babel/runtime/helpers/interopRequireDefault.js"),r=t(require("../../../../_babel/runtime/helpers/slicedToArray.js")),n=require("../../../../@max/jsx2mp-runtime.js"),i=t(require("../../../meituan-uni-createAnimation/lib/wechat-miniprogram/index.js")),a=require("../../../leez-context/lib/main/index.js"),s=require("../../../leez-style-util/lib/main/index.js"),u=require("./styles.js");e=(0,n.memo)((function(e){var t=e.className,o=e.theme,c=e.disabled,l=void 0!==c&&c,d=e.isOn,m=void 0!==d&&d,f=e.colorType,p=e.level,h=void 0===p?"l1":p,y=e.onPress,_=e.styleSheet,b=(0,n.useRef)(null);b.current||(b.current=i.default.createAnimation());var v=(0,n.useRef)(i.default.createAnimation()),S=(0,n.useRef)(),g=(0,n.useRef)(),j=(0,n.useState)({}),x=(0,r.default)(j,2),R=x[0],q=x[1],O=(0,n.useState)({}),T=(0,r.default)(O,2),k=T[0],w=T[1],D=(0,a.useComponentTheme)("switch",u.getSwitchTheme,o),A=(0,a.getGlobalTheme)(),C=(0,n.useMemo)((function(){return Object.assign(Object.assign({},D[h]),D)}),[D,h]),M=(0,n.useMemo)((function(){return(0,u.switchStyles)({disabled:l,isOn:m,colorType:f},D,C,A)}),[l,m,f,A,D,C]),z=C.width-2*C.borderWidth-C.rockerSize,P=(0,n.useRef)(m?{transform:[{translateX:z}]}:{}),F=(0,n.useRef)(m?{opacity:1}:{});(0,n.useEffect)((function(){var e,t,r=function(e){return b.current.translateX(e?z:0).step({duration:D.animateDuration,timingFunction:"ease"})},n=function(e){return v.current.opacity(e?1:0).step({duration:D.animateDuration,timingFunction:"ease"})};null!=m&&(m?(e=r(!0).export(S.current),t=n(!0).export(g.current),q(e),w(t)):function(){var e=r(!1).export(S.current),t=n(!1).export(g.current);q(e),w(t)}())}),[m,z,D.animateDuration]);var N=(0,s.flattenStyle)([M.rockerStyle,P.current]),X=(0,s.flattenStyle)([M.turnOnBgMask,F.current]),B=(0,s.flattenStyle)([M.container,_]);this._updateChildProps("0",{className:t,activeOpacity:D.activeOpacity,disabled:l,styleSheet:B,onPress:y}),this._updateData({_d0:t,_d1:D,_d2:l,_d3:R,_d4:k,_s0:(0,n.createStyle)(B),_s1:(0,n.createStyle)(N),_s2:(0,n.createStyle)(X)}),this._updateMethods({_e0:y}),this._registerRefs([{name:"rockerRef",method:S,type:"native",id:"id_0"},{name:"backgroundRef",method:g,type:"native",id:"id_1"}])})),Component((0,n.createComponent)(e,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.js'});require("gnc/npm/_max/leez-switch/lib/wechat-miniprogram/index.js");