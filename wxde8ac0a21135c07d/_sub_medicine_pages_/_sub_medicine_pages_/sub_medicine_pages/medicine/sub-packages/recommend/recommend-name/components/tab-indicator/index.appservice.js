$gwx63_XC_211=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_211 || [];
function gz$gwx63_XC_211_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_211_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_211_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_211_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tabInfo']])
Z([3,'name'])
Z([3,'clickItem'])
Z([3,'tab-item'])
Z([[7],[3,'index']])
Z([a,[3,'margin-left: '],[[2,'?:'],[[2,'>'],[[7],[3,'index']],[1,0]],[1,40],[1,0]],[3,'rpx']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectId']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_211_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_211_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_211=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_211=true;
var x=['./sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_211_1()
var x1CC=_v()
_(r,x1CC)
var o2CC=function(c4CC,f3CC,h5CC,gg){
var c7CC=_mz(z,'view',['bind:tap',2,'class',1,'data-index',2,'style',3],[],c4CC,f3CC,gg)
var o8CC=_v()
_(c7CC,o8CC)
if(_oz(z,6,c4CC,f3CC,gg)){o8CC.wxVkey=1
}
o8CC.wxXCkey=1
_(h5CC,c7CC)
return h5CC
}
x1CC.wxXCkey=2
_2z(z,0,o2CC,e,s,gg,x1CC,'item','index','name')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_211";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_211();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.wxml'] = [$gwx63_XC_211, './sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.wxml'] = $gwx63_XC_211( './sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.js";define("sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{tabInfo:{type:Array,value:[{name:"附近药店",id:0},{name:"快递发货",id:1}]},selectId:{type:Number,value:0}},methods:{clickItem:function(e){var t,i,n,l,o=null!==(t=null==e||null===(i=e.currentTarget)||void 0===i||null===(n=i.dataset)||void 0===n?void 0:n.index)&&void 0!==t?t:0,d=null===(l=this.properties.tabInfo)||void 0===l?void 0:l[o];this.properties.selectId!==(null==d?void 0:d.id)&&this.triggerEvent("onChangeTab",null==d?void 0:d.id)}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.js'});require("sub_medicine_pages/medicine/sub-packages/recommend/recommend-name/components/tab-indicator/index.js");