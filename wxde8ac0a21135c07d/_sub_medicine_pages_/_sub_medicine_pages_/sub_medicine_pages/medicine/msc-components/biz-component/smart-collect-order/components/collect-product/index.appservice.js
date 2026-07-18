$gwx63_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_53 || [];
function gz$gwx63_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'products']],[[2,'>'],[[6],[[7],[3,'products']],[3,'length']],[1,0]]])
Z([a,[3,'product-list '],[[2,'?:'],[[2,'==='],[[7],[3,'styleType']],[1,1]],[1,'product-list-new'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'styleType']],[1,1]],[[7],[3,'isFirstProductRow']]],[1,'product-list-new-first-c'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'styleType']],[1,1]],[[7],[3,'isLastProductRow']]],[1,'product-list-new-last-c'],[1,'']]])
Z([[2,'==='],[[7],[3,'styleType']],[1,1]])
Z([3,'product'])
Z([[7],[3,'products']])
Z([3,'index'])
Z([[9],[[9],[[8],'item',[[7],[3,'product']]],[[8],'index',[[7],[3,'index']]]],[[8],'isFromBuyNow',[[7],[3,'isFromBuyNow']]]])
Z([3,'product-item'])
Z(undefined)
Z(z[7])
Z([3,'onClickCollectProduct'])
Z([3,'product-container'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'lxParams']])
Z([[6],[[7],[3,'item']],[3,'detail_scheme']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'product-content'])
Z([[6],[[7],[3,'item']],[3,'selected_goods_num']])
Z([3,'product-img'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[[7],[3,'defaltImg']]])
Z([[6],[[7],[3,'item']],[3,'tag_info']])
Z([[7],[3,'cartProductCount']])
Z([[2,'?:'],[[2,'!='],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'origin_price']],[1,'']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'skus']],[1,0]],[3,'price']])
Z([3,'f24'])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_53=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml'];d_[x[0]]={}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx63_XC_53_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',10,'class',1,'data-index',2,'data-lxparams',3,'data-schema',4,'data-spuid',5],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',16,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,17,e,s,gg)){oD.wxVkey=1
}
var hG=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(xC,hG)
var fE=_v()
_(xC,fE)
if(_oz(z,21,e,s,gg)){fE.wxVkey=1
}
var oH=_mz(z,'flash-price',['cartProductCount',22,'originPrice',1,'price',2,'size',3],[],e,s,gg)
_(xC,oH)
var cF=_v()
_(xC,cF)
if(_oz(z,26,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_53_1()
var xOX=_v()
_(r,xOX)
if(_oz(z,0,e,s,gg)){xOX.wxVkey=1
var oPX=_mz(z,'scroll-view',['scrollX',-1,'class',1,'enableFlex',1],[],e,s,gg)
var fQX=_v()
_(oPX,fQX)
var cRX=function(oTX,hSX,cUX,gg){
var lWX=_v()
_(cUX,lWX)
var aXX=_oz(z,7,oTX,hSX,gg)
var tYX=_gd(x[0],aXX,e_,d_)
if(tYX){
var eZX=_1z(z,6,oTX,hSX,gg) || {}
var cur_globalf=gg.f
lWX.wxXCkey=3
tYX(eZX,eZX,lWX,gg)
gg.f=cur_globalf
}
else _w(aXX,x[0],1,504)
return cUX
}
fQX.wxXCkey=2
_2z(z,4,cRX,e,s,gg,fQX,'product','index','index')
_(xOX,oPX)
}
xOX.wxXCkey=1
xOX.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml'] = [$gwx63_XC_53, './sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml'] = $gwx63_XC_53( './sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../../../base/commonComponent-require.js"));Component({behaviors:[a.default],externalClasses:["parent-class"],data:{defaltImg:"https://p1.meituan.net/travelcube/0c6288462af86b23ea4066a051b3677e3102.png"},properties:{products:{type:Array,value:[]},cartProductCount:{type:Number,value:0},isFromBuyNow:{type:Boolean,value:!1},styleType:{type:Number,value:0},isFirstProductRow:{type:Boolean,value:!1},isLastProductRow:{type:Boolean,value:!1}},methods:{onClickCollectProduct:function(e){var a=e.currentTarget.dataset,r=a.schema,o=a.lxparams,l=a.index,u=t(t({},o.click.lab),{},{product_index:l});this.lxClick(o.click.bid,u),this.openLink(r,!0)}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/smart-collect-order/components/collect-product/index.js");