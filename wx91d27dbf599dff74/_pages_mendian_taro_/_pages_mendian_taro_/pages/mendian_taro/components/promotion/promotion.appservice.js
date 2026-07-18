$gwx23_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_27 || [];
function gz$gwx23_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'promotionApiStatus']],[1,true]])
Z([3,'promotion-box'])
Z([3,'i'])
Z([[7],[3,'promotionData']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'i']],[[7],[3,'promotionNum']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'canAddon']],[1,false]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'promotionStatus']],[1,false]],[[2,'>'],[[6],[[7],[3,'promotionData']],[3,'length']],[1,9]]],[[2,'!=='],[[7],[3,'promotionNum']],[[7],[3,'promotionDataAll']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_27=true;
var x=['./pages/mendian_taro/components/promotion/promotion.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_27_1()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',1,e,s,gg)
var e8I=_v()
_(a6I,e8I)
var b9I=function(xAJ,o0I,oBJ,gg){
var cDJ=_v()
_(oBJ,cDJ)
if(_oz(z,5,xAJ,o0I,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,6,xAJ,o0I,gg)){hEJ.wxVkey=1
}
hEJ.wxXCkey=1
}
cDJ.wxXCkey=1
return oBJ
}
e8I.wxXCkey=2
_2z(z,3,b9I,e,s,gg,e8I,'item','i','index')
var t7I=_v()
_(a6I,t7I)
if(_oz(z,7,e,s,gg)){t7I.wxVkey=1
}
t7I.wxXCkey=1
_(l5I,a6I)
}
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/promotion/promotion.wxml'] = [$gwx23_XC_27, './pages/mendian_taro/components/promotion/promotion.wxml'];else __wxAppCode__['pages/mendian_taro/components/promotion/promotion.wxml'] = $gwx23_XC_27( './pages/mendian_taro/components/promotion/promotion.wxml' );
	;__wxRoute = "pages/mendian_taro/components/promotion/promotion";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/promotion/promotion.js";define("pages/mendian_taro/components/promotion/promotion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(t){return t&&t.__esModule?t:{default:t}}(require("../../service/api"));new(require("../../../../bases/component").JDComponent)({properties:{promotionScene:{type:String,value:""},promotionInfo:{type:Object,value:null}},data:{promotionNum:10,promotionDataAll:"",promotionStatus:!1,promotionData:[],promotionApiStatus:!1,promotionHeight:"",promotionsIdArr:[]},ready:function(){this.getData()},methods:{getData:function(){if("promotionItem"==this.data.promotionScene){var o=this.data.promotionInfo?[this.data.promotionInfo]:[];this.setData({promotionData:o,promotionDataAll:o.length,promotionApiStatus:!0})}else t.default.getPromotionData(this)},getPromtionHeight:function(){var t=this;wx.createSelectorQuery().in(this).select(".promotion-box").boundingClientRect(function(o){var e=o.height;t.setData({promotionHeight:e})}).exec()},promotionMoreShow:function(){this.setData({promotionNum:this.data.promotionDataAll})},jumpMergeOrderPromotion:function(t){var o=t.target.dataset.id;this.$goto("/pages/mendian_taro/pages/mergeOrder/mergeOrder?promotionId="+o+"&promotionType=1","navigateTo")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/promotion/promotion.js'});require("pages/mendian_taro/components/promotion/promotion.js");