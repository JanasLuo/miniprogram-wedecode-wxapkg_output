$gwx1_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_48 || [];
function gz$gwx1_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'guide _div'])
Z([3,'guide-icon'])
Z([[7],[3,'logo']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_48=true;
var x=['./pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_48_1()
var b7K=_v()
_(r,b7K)
if(_oz(z,0,e,s,gg)){b7K.wxVkey=1
var o8K=_n('view')
_rz(z,o8K,'class',1,e,s,gg)
var x9K=_mz(z,'icon',['class',2,'logo',1],[],e,s,gg)
_(o8K,x9K)
var o0K=_n('slot')
_(o8K,o0K)
_(b7K,o8K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'] = [$gwx1_XC_48, './pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'];else __wxAppCode__['pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml'] = $gwx1_XC_48( './pages/asyncCom/stockfe-act-ui/h5/guide/index.wxml' );
	;__wxRoute = "pages/asyncCom/stockfe-act-ui/h5/guide/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/asyncCom/stockfe-act-ui/h5/guide/index.js";define("pages/asyncCom/stockfe-act-ui/h5/guide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/asyncCom/stockfe-act-ui/h5/guide/index"],{"03dc":function(e,t,n){n.r(t);var i={name:"yy-guide",props:{logo:{type:String,default:"https://wzq.gtimg.com/resource/images/dce69f20cda5266b72ce09b5f580fde1.png"},duration:{type:Number,default:3}},data:function(){return{visible:!0,timer:null}},components:{Icon:function(){n.e("/pages/asyncCom/stockfe-act-ui/h5/icon/index").then(function(){return resolve(n("b502"))}.bind(null,n)).catch(n.oe)}},mounted:function(){var e=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){e.visible=!1,e.$emit("timeend")}),1e3*this.duration)},destroyed:function(){this.timer&&clearTimeout(this.timer)}},o=n("2877"),c=Object(o.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component",{"/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component":function(e,t,n){n("543d").createComponent(n("03dc"))}},[["/pages/asyncCom/stockfe-act-ui/h5/guide/index-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/asyncCom/stockfe-act-ui/h5/guide/index.js'});require("pages/asyncCom/stockfe-act-ui/h5/guide/index.js");