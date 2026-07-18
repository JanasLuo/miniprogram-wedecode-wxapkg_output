$gwx34_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_50 || [];
function gz$gwx34_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'spuOtherInfo']],[[6],[[7],[3,'spuOtherInfo']],[3,'spuRecommend']]])
Z([3,'module'])
Z([[7],[3,'recommendList']])
Z([3,'*this'])
Z([[2,'&&'],[[7],[3,'recommendList']],[[6],[[7],[3,'recommendList']],[3,'length']]])
Z([3,'module-list-img'])
Z([[7],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_50=true;
var x=['./hotel-roomService/pages/superGroup/components/recommendedReason/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_50_1()
var a2T=_v()
_(r,a2T)
if(_oz(z,0,e,s,gg)){a2T.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',1,e,s,gg)
var e4T=_v()
_(t3T,e4T)
var b5T=function(x7T,o6T,o8T,gg){
var c0T=_v()
_(o8T,c0T)
if(_oz(z,4,x7T,o6T,gg)){c0T.wxVkey=1
}
c0T.wxXCkey=1
return o8T
}
e4T.wxXCkey=2
_2z(z,2,b5T,e,s,gg,e4T,'item','index','*this')
var hAU=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(t3T,hAU)
_(a2T,t3T)
}
a2T.wxXCkey=1
a2T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pages/superGroup/components/recommendedReason/index.wxml'] = [$gwx34_XC_50, './hotel-roomService/pages/superGroup/components/recommendedReason/index.wxml'];else __wxAppCode__['hotel-roomService/pages/superGroup/components/recommendedReason/index.wxml'] = $gwx34_XC_50( './hotel-roomService/pages/superGroup/components/recommendedReason/index.wxml' );
	;__wxRoute = "hotel-roomService/pages/superGroup/components/recommendedReason/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pages/superGroup/components/recommendedReason/index.js";define("hotel-roomService/pages/superGroup/components/recommendedReason/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{spuOtherInfo:{type:Object,value:{},observer:function(){this.formatReason()}}},data:{imgUrl:"",recommendList:[]},methods:{formatReason:function(){var e=(this.data.spuOtherInfo||{}||{}).spuRecommend||{},t=e.imgUrl,o=void 0===t?"":t,s=e.recommendList,r=void 0===s?[]:s;this.setData({imgUrl:o,recommendList:r})}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pages/superGroup/components/recommendedReason/index.js'});require("hotel-roomService/pages/superGroup/components/recommendedReason/index.js");