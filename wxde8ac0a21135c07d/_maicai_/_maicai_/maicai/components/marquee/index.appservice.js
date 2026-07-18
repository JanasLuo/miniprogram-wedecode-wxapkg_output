$gwx61_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_34 || [];
function gz$gwx61_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpeningScroll']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_34=true;
var x=['./maicai/components/marquee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_34_1()
var c5N=_v()
_(r,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
}
c5N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/marquee/index.wxml'] = [$gwx61_XC_34, './maicai/components/marquee/index.wxml'];else __wxAppCode__['maicai/components/marquee/index.wxml'] = $gwx61_XC_34( './maicai/components/marquee/index.wxml' );
	;__wxRoute = "maicai/components/marquee/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/marquee/index.js";define("maicai/components/marquee/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,t=e(require("../../npm/@babel/runtime/regenerator/index.js")),r=e(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js"));require("../../utils/component.js")(new function(){this.attached=function(){var e=this;setTimeout((function(){e.computeIsRequiredScroll()}),500),this.completeInit=!0},this.methods={queryDom:function(e){var t=this.createSelectorQuery();return new Promise((function(r){t.select(e).boundingClientRect((function(e){r(e&&e.width||0)})).exec()}))},computeIsRequiredScroll:function(){var e=this;return(0,r.default)(t.default.mark((function r(){var n,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.queryDom(".marquee");case 2:return n=t.sent,t.next=5,e.queryDom(".marquee-text");case 5:i=t.sent,n<i&&e.setData({isOpeningScroll:!0,duration:n/e.data.speed*1e3+"ms"});case 7:case"end":return t.stop()}}),r)})))()}},this.properties={bgColor:{type:String,value:"#FFF"},fontColor:{type:String,value:"#000"},borderColor:{type:String,value:"rgba(11,131,217,0.18)"},height:{type:Number,value:60},scrollamount:{type:Number,value:.3},innerText:{type:String,observer:function(e){var t=this;this.setData({pageInnerText:e,isOpeningScroll:!1,duration:0},(function(){t.completeInit&&t.computeIsRequiredScroll()}))}},speed:{type:Number,value:16},gapWidth:{type:Number,value:16},isShowWeatherDetail:{type:Boolean,value:!1}},this.data={isOpeningScroll:!1,duration:0,pageInnerText:""}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/marquee/index.js'});require("maicai/components/marquee/index.js");