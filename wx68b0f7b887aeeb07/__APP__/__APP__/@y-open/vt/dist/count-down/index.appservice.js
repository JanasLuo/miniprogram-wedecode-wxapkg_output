$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'t-count-down'])
Z([[7],[3,'useSlot']])
Z([3,'_tic'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./@y-open/vt/dist/count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var oJB=_n('view')
_rz(z,oJB,'class',0,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,1,e,s,gg)){fKB.wxVkey=1
var cLB=_n('slot')
_(fKB,cLB)
}
else{fKB.wxVkey=2
}
fKB.wxXCkey=1
_(r,oJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y-open/vt/dist/count-down/index.wxml'] = [$gwx_XC_7, './@y-open/vt/dist/count-down/index.wxml'];else __wxAppCode__['@y-open/vt/dist/count-down/index.wxml'] = $gwx_XC_7( './@y-open/vt/dist/count-down/index.wxml' );
	;__wxRoute = "@y-open/vt/dist/count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y-open/vt/dist/count-down/index.js";define("@y-open/vt/dist/count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Gu+y",Object.assign({},require("~/v.js").modules,{"Gu+y":function(t,e,i){function s(t,e){void 0===e&&(e=2);for(var i=t+"";i.length<e;)i="0"+i;return i}i.r(e);function a(t){return{days:Math.floor(t/864e5),hours:Math.floor(t%864e5/36e5),minutes:Math.floor(t%36e5/6e4),seconds:Math.floor(t%6e4/1e3),milliseconds:Math.floor(t%1e3)}}function r(t){return setTimeout(t,30)}var o={name:"t-count-down",props:{useSlot:Boolean,millisecond:Boolean,time:Number,format:{type:String,default:"HH:mm:ss"},autoStart:{type:Boolean,default:!0}},data:()=>({formattedTime:"0"}),logicData:()=>({timeData:a(0)}),watch:{time(){this.reset()}},destroyed(){clearTimeout(this.tid),this.tid=null},mounted(){this.reset()},methods:{start(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause(){this.counting=!1,clearTimeout(this.tid)},reset(){this.pause(),this.remain=this.time,this.setRemain(this.remain),this.autoStart&&this.start()},tick(){this.millisecond?this.microTick():this.macroTick()},microTick(){this.tid=r(()=>{this.setRemain(this.getRemain()),0!==this.remain&&this.microTick()})},macroTick(){this.tid=r(()=>{var t,e,i=this.getRemain();t=i,e=this.remain,(Math.floor(t/1e3)!==Math.floor(e/1e3)||0===i)&&this.setRemain(i),0!==this.remain&&this.macroTick()})},getRemain(){return Math.max(this.endTime-Date.now(),0)},setRemain(t){this.remain=t;var e=a(t);this.useSlot&&this.$emit("change",e),this.formattedTime=function(t,e){var{days:i}=e,{hours:a,minutes:r,seconds:o,milliseconds:n}=e;return-1===t.indexOf("DD")?a+=24*i:t=t.replace("DD",s(i)),-1===t.indexOf("HH")?r+=60*a:t=t.replace("HH",s(a)),-1===t.indexOf("mm")?o+=60*r:t=t.replace("mm",s(r)),-1===t.indexOf("ss")?n+=1e3*o:t=t.replace("ss",s(o)),t.replace("SSS",s(n,3))}(this.format,e),0===t&&(this.pause(),this.$emit("finish"))}},ud:!0},n=i("9ZMt");e.default=n.default.component(o)}}));
},{isPage:false,isComponent:true,currentFile:'@y-open/vt/dist/count-down/index.js'});require("@y-open/vt/dist/count-down/index.js");