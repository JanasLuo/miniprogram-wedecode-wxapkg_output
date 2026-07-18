$gwx29_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_9 || [];
function gz$gwx29_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'pendant']],[3,'width']],[[6],[[7],[3,'pendant']],[3,'templateStyles']]],[[6],[[7],[3,'pendant']],[3,'templateBindingDatas']]])
Z([[7],[3,'pendant']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_9=true;
var x=['./pages/search/components/main-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_9_1()
var b3H=_v()
_(r,b3H)
if(_oz(z,0,e,s,gg)){b3H.wxVkey=1
var o4H=_n('pendant')
_rz(z,o4H,'props',1,e,s,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/main-layer/index.wxml'] = [$gwx29_XC_9, './pages/search/components/main-layer/index.wxml'];else __wxAppCode__['pages/search/components/main-layer/index.wxml'] = $gwx29_XC_9( './pages/search/components/main-layer/index.wxml' );
	;__wxRoute = "pages/search/components/main-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/main-layer/index.js";define("pages/search/components/main-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../../common/fe_report/usability")),a={data:{pendant:null,scale:1},props:{size:{type:Object,value:{}},mainLayerInfo:{type:Object,value:{}}},watch:{size:{handler:function(e){this.updateData(e)}}},methods:{updateData:function(e){e&&e.width&&this.data.pendant&&this.setData({scale:e.width/this.data.pendant.width})},onLayerErr:function(e){console.log("~~~~errCallback~~~~",e);try{var a=e||{},i="pendant error! errorCode: "+a.code+", message: "+a.message+", skuId: "+(this.mainLayerInfo.skuId||"");t&&t.umpBiz({bizid:759,operation:46,result:1,message:i})}catch(e){console.log("~~~~errCallback~~~~",e)}},onSucces:function(e){try{t&&t.umpBiz({bizid:759,operation:46,result:0,message:"render success skuId = "+(this.mainLayerInfo.skuId||"")})}catch(e){console.log("~~~~successCallback~~~~",e)}}},attached:function(){this.size&&this.size.width&&this.mainLayerInfo&&this.mainLayerInfo.templateStyles&&this.mainLayerInfo.templateBindingDatas&&this.setData({pendant:{source:"wxappSearch",width:this.size.width,height:this.size.height,templateStyles:this.mainLayerInfo.templateStyles||[],templateBindingDatas:this.mainLayerInfo.templateBindingDatas||[],skuId:this.mainLayerInfo.skuId||""}})}};new e.WqComponent(a,"main-layer");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/main-layer/index.js'});require("pages/search/components/main-layer/index.js");