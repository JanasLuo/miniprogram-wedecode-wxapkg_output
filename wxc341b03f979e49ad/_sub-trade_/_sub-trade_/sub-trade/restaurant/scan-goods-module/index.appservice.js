$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'content'])
Z([[2,'&&'],[[7],[3,'productList']],[[6],[[7],[3,'productList']],[3,'length']]])
Z([[7],[3,'productList']])
Z([3,'index'])
Z([3,'food-info'])
Z([3,'spu-tag-container'])
Z([[6],[[7],[3,'item']],[3,'promotion_info']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'spec']]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'skus']],[3,'length']],[1,1]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'attrs']],[3,'length']],[1,0]]])
Z([3,'food-item-price-info'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([[2,'?:'],[[2,'!='],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']],[1,'']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']])
Z([3,'f32'])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'份']]],[[2,'+'],[1,'/'],[[6],[[7],[3,'item']],[3,'unit']]],[1,'']])
Z(z[10])
Z(z[11])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'rise']],[1,'']],[[6],[[7],[3,'item']],[3,'textOriginPrice']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'min_price']])
Z(z[14])
Z([[2,'+'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'rise']],[[6],[[7],[3,'item']],[3,'rise']],[1,'']],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'unit']],[1,'份']]],[[2,'+'],[1,'/'],[[6],[[7],[3,'item']],[3,'unit']]],[1,'']]])
Z([3,'onClickAddFood'])
Z([3,'onClickChooseFood'])
Z([3,'showModalNonsale'])
Z([3,'scan'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'poiStatus']])
Z([[7],[3,'skuCountMap']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./sub-trade/restaurant/scan-goods-module/index.wxml','../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var oXH=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var lYH=_v()
_(r,lYH)
if(_oz(z,0,e,s,gg)){lYH.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',1,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,2,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_n('view')
_rz(z,c8H,'class',5,x5H,o4H,gg)
var o0H=_n('view')
_rz(z,o0H,'class',6,x5H,o4H,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,7,x5H,o4H,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,8,x5H,o4H,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
_(c8H,o0H)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,9,x5H,o4H,gg)){h9H.wxVkey=1
var lCI=_mz(z,'flash-price',['class',10,'disabled',1,'originPrice',2,'price',3,'size',4,'unit',5],[],x5H,o4H,gg)
_(h9H,lCI)
}
else{h9H.wxVkey=2
var aDI=_mz(z,'flash-price',['class',16,'disabled',1,'originPrice',2,'price',3,'size',4,'unit',5],[],x5H,o4H,gg)
_(h9H,aDI)
}
var tEI=_mz(z,'food-count-unit',['bind:onClickAddFood',22,'bind:onClickChooseFood',1,'bind:showModalNonsale',2,'foodItem',3,'index',4,'item',5,'poiStatus',6,'skuCountMap',7],[],x5H,o4H,gg)
_(c8H,tEI)
h9H.wxXCkey=1
h9H.wxXCkey=3
h9H.wxXCkey=3
_(o6H,c8H)
return o6H
}
e2H.wxXCkey=4
_2z(z,3,b3H,e,s,gg,e2H,'item','index','index')
t1H.wxXCkey=1
_(lYH,aZH)
}
lYH.wxXCkey=1
lYH.wxXCkey=3
oXH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-trade/restaurant/scan-goods-module/index.wxml'] = [$gwx16_XC_4, './sub-trade/restaurant/scan-goods-module/index.wxml'];else __wxAppCode__['sub-trade/restaurant/scan-goods-module/index.wxml'] = $gwx16_XC_4( './sub-trade/restaurant/scan-goods-module/index.wxml' );
	;__wxRoute = "sub-trade/restaurant/scan-goods-module/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-trade/restaurant/scan-goods-module/index.js";define("sub-trade/restaurant/scan-goods-module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,o=e(require("../../../pages/component_base.js")),t=e(require("../../../utils/mix.js")),i={properties:{isShow:{type:Boolean,value:!1},productList:{type:Array,value:[]},poiStatus:Number,cartCountMap:{type:Object,value:{}},skuCountMap:{type:Object,value:{}}},methods:{closeDialog:function(){this.triggerEvent("onCloseScanGoodsDialog")},onClickAddFood:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("onClickAddFood",e.detail),this.triggerEvent("onSpreadCart",e.detail.id)},onClickChooseFood:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("onClickChooseFood",e.detail,!0)},showModalNonsale:function(e){this.triggerEvent("onCloseScanGoodsDialog"),this.triggerEvent("showModalNonsale",e.detail)}}};require("../../../npm/@sgfe/sg-replace-comp/index.js").component((0,t.default)(i,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-trade/restaurant/scan-goods-module/index.js'});require("sub-trade/restaurant/scan-goods-module/index.js");