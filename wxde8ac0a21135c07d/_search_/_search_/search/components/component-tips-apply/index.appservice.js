$gwx80_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_16 || [];
function gz$gwx80_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'padding-left: 30rpx; line-height:'],[[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'templateHeight']],[1,69]],[3,'rpx; background-color: #FFF9DE']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'title']],[[6],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'title']],[3,'text1']]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_16=true;
var x=['./search/components/component-tips-apply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_16_1()
var o0K=_mz(z,'component-tips',['style',0,'text',1],[],e,s,gg)
_(r,o0K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-tips-apply/index.wxml'] = [$gwx80_XC_16, './search/components/component-tips-apply/index.wxml'];else __wxAppCode__['search/components/component-tips-apply/index.wxml'] = $gwx80_XC_16( './search/components/component-tips-apply/index.wxml' );
	;__wxRoute = "search/components/component-tips-apply/index";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-tips-apply/index.js";define("search/components/component-tips-apply/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=a(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),o=a(require("../../utils/index")),i="b_group_oldtips_wxapp_mv",n=getApp();Component({options:{virtualHost:!0,styleIsolation:"apply-shared"},properties:{data:{type:Object,value:{},observer:"onDataSourceChange"},searchBarData:{type:Object,value:{}},options:{type:Object,value:{}}},data:{},methods:{getReportData:function(){var a=o.default.getCommonReportData.call(this),r=this.data.data.itemDynamic,s=r.title,p=r.trace;return e({title:s,trace:p,city:n.globalData.cityId,abtest:t({},i,"new")},a)},reportCommonMv:function(){var t=this.getReportData();r.default.moduleView(i,t,{cid:"c_v08khz16"}),this.extraData&&(this.extraData.reportCommonMvDone=!0)},onDataSourceChange:function(t){Object.keys(t).length>0&&this.extraData&&!this.extraData.reportCommonMvDone&&this.reportCommonMv()}},lifetimes:{created:function(){this.extraData={},this.extraData.reportCommonMvDone=!1},attached:function(){},detached:function(){}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-tips-apply/index.js'});require("search/components/component-tips-apply/index.js");