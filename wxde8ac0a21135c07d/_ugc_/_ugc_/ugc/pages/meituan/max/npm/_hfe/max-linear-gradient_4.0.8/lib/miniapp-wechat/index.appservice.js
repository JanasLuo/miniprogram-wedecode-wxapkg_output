$gwx98_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_2 || [];
function gz$gwx98_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_2=true;
var x=['./ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_2_1()
var hG=_n('slot')
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.wxml'] = [$gwx98_XC_2, './ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.wxml'] = $gwx98_XC_2( './ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.js";define("ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{styleIsolation:"apply-shared"},properties:{className:{type:String},styleSheet:{type:String},start:{type:Object,value:{}},end:{type:Object,value:{}},colors:{type:Array,value:[]},locations:{type:Array,value:[]},angle:{type:Number,optionalTypes:[Object],value:{}}},data:{colorLocationInfo:"",degree:0,nodeWidth:3,nodeHeight:3},observers:{"start, end, nodeWidth, nodeHeight":function(t,e,o,n){var i,a,r,l=-Math.atan2((e.y-t.y)*n,(t.x-e.x)*o)/(Math.PI/180)-90,s="number"==typeof(null==(i=this.properties)?void 0:i.angle)||"string"==typeof(null==(a=this.properties)?void 0:a.angle)?null==(r=this.properties)?void 0:r.angle:l;this.setData({degree:s})},"colors, locations":function(t,e){var o=null==t?void 0:t.map((function(t,o){return t+(null!=e&&e.length?" "+((n=e[o])?100*n+"%":0):"");var n}));this.setData({colorLocationInfo:o.join(",")})}},ready:function(){var t=this;this.createSelectorQuery().in(this).select(".linear").boundingClientRect((function(e){e&&t.setData({nodeWidth:e.right>3?e.right:3,nodeHeight:e.bottom>3?e.bottom:3})})).exec()}});
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.js'});require("ugc/pages/meituan/max/npm/_hfe/max-linear-gradient_4.0.8/lib/miniapp-wechat/index.js");