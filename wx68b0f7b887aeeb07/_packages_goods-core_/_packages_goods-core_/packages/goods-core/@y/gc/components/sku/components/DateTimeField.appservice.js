$gwx63_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_54 || [];
function gz$gwx63_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,true])
Z([1,false])
Z([3,'e9f3a'])
Z(z[3])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'type']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_54=true;
var x=['./packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_54_1()
var e6K=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var b7K=_mz(z,'a',['bind:_init',2,'center',1,'enableNative',2,'inputClass',3,'isLink',4,'label',5,'placeholder',6,'readonly',7,'required',8,'type',9,'value',10],[],e,s,gg)
_(e6K,b7K)
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = [$gwx63_XC_54, './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = $gwx63_XC_54( './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/components/DateTimeField";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/components/DateTimeField.js";define("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Fs2Y",Object.assign({},require("~/v.js").modules,{Fs2Y:function(e,t,a){a.r(t);var i={date:"选择年月日",time:"选择时间",datetime:"选择日期时间"},s={props:{message:{type:Object,default:()=>({})},value:{type:String,default:""},index:Number},data(){return{showDatePicker:!1,currentDate:"time"===this.message.type?"":new Date().getTime(),minDate:new Date(new Date().getFullYear()-150,0,1).getTime()}},computed:{title(){var{message:e}=this;return i[e.type]}},watch:{value(e){var t=e.replace(/-/g,"/");switch(this.message.type){case"time":this.currentDate=t;break;case"date":case"datetime":this.currentDate=new Date(t).getTime();}}},methods:{onClick(){var{type:e}=this.message;this.$emit("date-click",{value:this.currentDate,type:e,index:this.index,title:i[e],minDate:"time"===e?"":this.minDate})}}},r=a("9ZMt");t.default=r.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/components/DateTimeField.js'});require("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js");