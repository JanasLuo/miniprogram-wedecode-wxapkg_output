$gwx58_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_96 || [];
function gz$gwx58_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dialog-mask'])
Z([3,'onClickPop'])
Z([3,'pop-bg'])
Z([[6],[[7],[3,'resourceNiche']],[3,'popPic']])
Z([3,'onCloseResourceNicheDialog'])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/f48a563396a56564675616aa8e4d0a182364.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_96=true;
var x=['./shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_96_1()
var lAXB=_n('view')
_rz(z,lAXB,'class',0,e,s,gg)
var aBXB=_mz(z,'image',['bind:tap',1,'class',1,'src',2],[],e,s,gg)
_(lAXB,aBXB)
var tCXB=_mz(z,'image',['bind:tap',4,'class',1,'src',2],[],e,s,gg)
_(lAXB,tCXB)
_(r,lAXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'] = [$gwx58_XC_96, './shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'];else __wxAppCode__['shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml'] = $gwx58_XC_96( './shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.wxml' );
	;__wxRoute = "shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js";define("shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../../../shangou/adapter/index.js"),t=e(require("../../view_click.js")),o=e(require("../../../../../shangou/utils/mix.js")),r=i.wxAPI.navigateTo,a={properties:{resourceNiche:{type:Object,value:{}},isShow:{type:Boolean,value:!1,observer:function(e){e&&this._lxViewClick("view","b_waimai_0vxjbhsu_mv",{page_type:5})}}},methods:{onCloseResourceNicheDialog:function(){this._lxViewClick("click","b_waimai_8dw67de0_mc",{page_type:5}),this.triggerEvent("onCloseResourceNicheDialog")},onClickPop:function(){this._lxViewClick("click","b_waimai_o5tjjli9_mc",{page_type:5});var e=this.data.resourceNiche.url;/http/.test(e||"")?r({url:"/pages/web-view/web-view?webviewUrl=".concat(encodeURIComponent(e)),notNeedAdapter:!1}):r({url:e})}}};Component((0,o.default)(a,t.default));
},{isPage:false,isComponent:true,currentFile:'shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js'});require("shangou2/sub-activity-inner/spell-lucky/components/resource-niche-dialog/index.js");