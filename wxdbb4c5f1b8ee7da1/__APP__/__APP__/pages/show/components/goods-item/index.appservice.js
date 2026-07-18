$gwx_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_87 || [];
function gz$gwx_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'goodsDetail']])
Z([3,'btnClick'])
Z([a,[3,'goods-item custom-item '],[[12],[[6],[[7],[3,'tools']],[3,'customClassName']],[[5],[[5],[[5],[[7],[3,'needCustomClass']]],[[6],[[7],[3,'goodsDetail']],[3,'index']]],[[6],[[7],[3,'goodsDetail']],[3,'total']]]]])
Z([[6],[[7],[3,'goodsDetail']],[3,'originPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_87=true;
var x=['./pages/show/components/goods-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_87_1()
var eFHB=_v()
_(r,eFHB)
if(_oz(z,0,e,s,gg)){eFHB.wxVkey=1
var bGHB=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oHHB=_v()
_(bGHB,oHHB)
if(_oz(z,3,e,s,gg)){oHHB.wxVkey=1
}
oHHB.wxXCkey=1
_(eFHB,bGHB)
}
eFHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/goods-item/index.wxml'] = [$gwx_XC_87, './pages/show/components/goods-item/index.wxml'];else __wxAppCode__['pages/show/components/goods-item/index.wxml'] = $gwx_XC_87( './pages/show/components/goods-item/index.wxml' );
	;__wxRoute = "pages/show/components/goods-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/goods-item/index.js";define("pages/show/components/goods-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../scripts/show/activity"),o=(e=t)&&e.__esModule?e:{default:e},s=require("../../../../config/show/showConfig"),a=getApp();a.MovieComponent({externalClasses:["custom-item"],properties:{goodsDetail:{type:Object,value:null,observer:function(e){e&&this.setData({goodsImg:a.img(e.goodsImg,{w:200,h:200})})}},needCustomClass:{type:Boolean,default:!1}},data:{goodsImg:""},methods:{btnClick:function(){var e=(this.data.goodsDetail||{}).goodsId;if(e){var t=(0,s.getMallUrl)()+"/mmall/store/detail/"+e;o.default.jumpPageOrWeb("/pages/mall/index?url="+encodeURIComponent(t)),this.stats("b_movie_wyqr5ujk_mc")}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/goods-item/index.js'});require("pages/show/components/goods-item/index.js");