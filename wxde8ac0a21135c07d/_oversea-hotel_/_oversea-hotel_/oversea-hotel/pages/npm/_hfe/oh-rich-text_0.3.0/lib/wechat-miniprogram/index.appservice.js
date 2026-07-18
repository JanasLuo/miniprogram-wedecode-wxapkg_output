$gwx52_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_68 || [];
function gz$gwx52_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_68=true;
var x=['./oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_68_1()
var xCO=_v()
_(r,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.wxml'] = [$gwx52_XC_68, './oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.wxml'] = $gwx52_XC_68( './oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.js";define("oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@max/jsx2mp-runtime_1.0.17");Component((0,e.createComponent)((function(t){var n=t.className,o=t.textStyle,i=t.numberOfLines,l=t.onPress,s=t.highlights,r=void 0===s?[]:s,d=t.content,u=function(e,t){t.sort((function(e,t){return e.offset-t.offset}));var n,o,i,l,s,r,d,u,f=[];if(!((null==e?void 0:e.length)>0))return f;for(f.push({subText:e,startIndex:0,endIndex:e.length}),n=0,o=0;o<t.length;o++)(l=(i=t[o]).offset)<n||((s=f[f.length-1]).endIndex=l,s.subText=e.substring(s.startIndex,s.endIndex),n=r=l+i.length,f.push({subText:e.substring(l,r),fontStyle:{color:i.color,fontSize:i.fontSize},startIndex:l,endIndex:r}),r<e.length-1&&(d=r,u=e.length,f.push({subText:e.substring(d,u),startIndex:d,endIndex:u})));return f}(void 0===d?"":d,r);this._updateData({_d0:n,_d1:i,_d2:u.map((function(t,n){var i,l,s,r,d={};return(null===(i=t.fontStyle)||void 0===i?void 0:i.fontSize)&&(d.fontSize="".concat(null===(l=t.fontStyle)||void 0===l?void 0:l.fontSize,"rpx")),(null===(s=t.fontStyle)||void 0===s?void 0:s.color)&&(d.color=null===(r=t.fontStyle)||void 0===r?void 0:r.color),{item:t,index0:n,_a:i,_b:l,_c:s,_d:r,hilightStyle:d,_s0:(0,e.createStyle)([o,d]),_d0:t.subText}})),_s0:(0,e.createStyle)((0,e.createStyle)(o,{type:"ellipsisStyle",value:"undefined"}))}),this._updateMethods({_e0:l})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.js'});require("oversea-hotel/pages/npm/_hfe/oh-rich-text_0.3.0/lib/wechat-miniprogram/index.js");