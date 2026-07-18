$gwx64_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_20 || [];
function gz$gwx64_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'close',[[8],'en',[1,'handleClose']]])
Z([3,'bottom'])
Z([[7],[3,'showRegionSelector']])
Z([1,7011])
Z([[7],[3,'regionInfo']])
Z(z[0])
Z(z[1])
Z(z[1])
Z([[9],[[8],'confirm',[[8],'en',[1,'handleConfirm']]],[[8],'cancel',[[8],'en',[1,'handleClose']]]])
Z([[7],[3,'areaValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_20=true;
var x=['./packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_20_1()
var xME=_mz(z,'a',['bind:_init',0,'bind:close',1,'data-t',1,'position',2,'show',3,'zIndex',4],[],e,s,gg)
var oNE=_mz(z,'b',['areaList',6,'bind:_init',1,'bind:cancel',2,'bind:confirm',3,'data-t',4,'value',5],[],e,s,gg)
_(xME,oNE)
_(r,xME)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'] = [$gwx64_XC_20, './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'];else __wxAppCode__['packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml'] = $gwx64_XC_20( './packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.wxml' );
	;__wxRoute = "packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js";define("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("qNB7",Object.assign({},require("~/v.js").modules,{qNB7:function(e,t,i){i.r(t);var a=i("US/N"),s={name:"AttributeRegion",props:{item:{type:Object}},data:()=>({showRegionSelector:!1,regionInfo:{},showValue:"",areaValue:""}),created(){this.item.value&&(this.areaValue=this.item.value),this.item.extValue&&(this.showValue=this.item.extValue)},computed:{displayValue(){return this.showValue||"请选择"+this.item.name}},methods:{handleSelectRegion(){Object(a.default)({method:"GET",path:"/wscuser/membercenter/setting/getAllRegion.json"}).then(e=>{this.regionInfo=e||{},this.item.value&&(this.areaValue=this.item.value),this.item.extValue&&(this.showValue=this.item.extValue),this.showRegionSelector=!0,this.$emit("withSwitchOtherPopup",!0)})},handleConfirm(e){this.showValue=e.values.map(e=>e.name).join(" ");var t=e.values[e.values.length-1].code;this.areaValue=t,this.$emit("onChange",{id:this.item.attributeId,value:t}),this.handleClose()},handleClose(){this.showRegionSelector=!1,this.$emit("withSwitchOtherPopup",!1)}},ud:!0},h=i("9ZMt");t.default=h.default.component(s)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js'});require("packages/goods-minor/@y/tuc/src/fast-join/de-cpn/region/index.js");