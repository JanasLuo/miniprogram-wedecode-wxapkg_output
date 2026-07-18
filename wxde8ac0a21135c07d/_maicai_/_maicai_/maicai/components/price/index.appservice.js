$gwx61_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_44 || [];
function gz$gwx61_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'sellUnitValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_44=true;
var x=['./maicai/components/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_44_1()
var oDS=_v()
_(r,oDS)
if(_oz(z,0,e,s,gg)){oDS.wxVkey=1
}
oDS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/price/index.wxml'] = [$gwx61_XC_44, './maicai/components/price/index.wxml'];else __wxAppCode__['maicai/components/price/index.wxml'] = $gwx61_XC_44( './maicai/components/price/index.wxml' );
	;__wxRoute = "maicai/components/price/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/price/index.js";define("maicai/components/price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../utils/component.js")(new function(){this.attached=function(){!this.data.configCallFlag&&this.priceConfigAnalyze()},this.methods={priceConfigAnalyze:function(){var e=this.data,t=e.defaultPriceConfig,i=e.priceConfig,n="font-family: "+(i&&i.priceFontFamily||t.priceFontFamily),l="font-family: "+(i&&i.sellUnitFontFamily||t.sellUnitFontFamily),o="line-height: "+(i&&i.lineHeight||t.lineHeight)+";",a="font-size: "+(i&&i.moneyUnitFontSize||t.moneyUnitFontSize)+"; \n                font-weight: "+(i&&i.fontWeight||t.fontWeight)+"; \n                color: "+(i&&i.color?i.color:i&&i.dash?"#B0B3B8":"#FF1929")+"; "+n,r="font-size: "+(i&&i.priceFontSize||t.priceFontSize)+"; \n                font-weight: "+(i&&i.fontWeight||t.fontWeight)+"; \n                color: "+(i&&i.color?i.color:i&&i.dash?"#B0B3B8":"#FF1929")+"; \n                margin-left: "+(i&&i.distance||t.distance)+"; "+n,s="font-size: "+(i&&i.sellUnitSize||t.sellUnitSize)+"; \n                margin-left: "+(i&&i.sellUnitDistance||t.sellUnitDistance)+";\n                color: "+(i&&i.sellUnitColor||t.sellUnitColor)+"; "+l,c=i&&i.dash?o+" text-decoration: line-through; text-decoration-color: "+(i&&i.color?i.color:"#999999")+"; align-items: baseline;":o+" align-items: "+(i&&"center"===i.alignStyle?"center":"baseline");this.setData({containerStyleStr:c,moneyUnitStyleStr:a,priceStyleStr:r,sellUnitStyleStr:s})}},this.properties={priceConfig:{type:Object,value:{},observer:function(e){0!==Object.keys(e||{}).length&&(!this.data.configCallFlag&&this.setData({configCallFlag:!0}),this.priceConfigAnalyze(e))}},priceInfo:{type:Object,value:{},observer:function(e){0!==Object.keys(e||{}).length&&this.setData({moneyUnit:"¥",priceValue:(e&&e.text||"").replace("¥","").replace("￥","")})}},sellUnit:{type:Object,value:{},observer:function(e){this.setData({sellUnitValue:(e&&e.text||"").replace("/","")})}}},this.data={configCallFlag:!1,sellUnitValue:"",defaultPriceConfig:{color:"",moneyUnitFontSize:"20rpx",distance:"0rpx",priceFontFamily:"PingFangSC-Regular",priceFontSize:"28rpx",sellUnitDistance:"0rpx",sellUnitFontFamily:"",sellUnitSize:"20rpx",sellUnitColor:"#999999",dash:!1,alignStyle:"bottom",fontWeight:"normal",lineHeight:"normal"}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/price/index.js'});require("maicai/components/price/index.js");