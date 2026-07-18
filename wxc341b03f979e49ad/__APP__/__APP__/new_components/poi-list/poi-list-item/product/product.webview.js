$gwx_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_89 || [];
function gz$gwx_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'products']],[3,'length']],[1,0]])
Z([3,'product-container'])
Z([[7],[3,'scrollLeftPos']])
Z([3,'width: 164rpx;height: 100%; display:inline-block;'])
Z([3,'product'])
Z([[7],[3,'products']])
Z([[7],[3,'index']])
Z([3,'product-item'])
Z([3,'reportProductView'])
Z(z[6])
Z([3,'onClickProduct'])
Z([[7],[3,'catid']])
Z([[7],[3,'codes']])
Z(z[6])
Z([[7],[3,'poi']])
Z([[7],[3,'poiid']])
Z([[7],[3,'poiindex']])
Z([[6],[[7],[3,'product']],[3,'scheme']])
Z([[6],[[7],[3,'product']],[3,'sku_id']])
Z([[6],[[7],[3,'product']],[3,'spu_id']])
Z([3,'product-list'])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'poi']],[3,'ad_type']],[1,0]]])
Z(z[6])
Z([3,'event_id\x3db_waimai_uoan47l1_mc'])
Z([[7],[3,'env']])
Z([a,[[7],[3,'adExtra']],[3,'\x26spu_id\x3d'],[[2,'||'],[[6],[[7],[3,'product']],[3,'spu_id']],[1,'']],[3,'\x26spu_index\x3d'],z[6]])
Z([[6],[[7],[3,'poi']],[3,'_chargeInfoWithFeExtra']])
Z([3,'event_id\x3db_waimai_uoan47l1_mv'])
Z([3,'meituan_waimai'])
Z([[9],[[8],'item',[[7],[3,'product']]],[[8],'index',[[7],[3,'index']]]])
Z(z[7])
Z(z[29])
Z(z[7])
Z([3,'width: 16rpx;height: 100%; display:inline-block;'])
Z(undefined)
Z(z[7])
Z([a,[3,'observer'],z[6]])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z([[6],[[7],[3,'item']],[3,'sku_id']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'product-area'])
Z([1,134])
Z([1,'display: block;border-radius: 12rpx; overflow:hidden;'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[[7],[3,'defaltImg']]])
Z([1,180])
Z([3,'gray-background'])
Z([[6],[[7],[3,'item']],[3,'tag_info']])
Z([3,'tag'])
Z([a,[[6],[[7],[3,'item']],[3,'tag_info']]])
Z([3,'product-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'unify_price']])
Z([3,'SUB_TILE_POI_LIST_PRODUCT'])
Z([3,'5'])
Z([3,'24'])
Z(z[53])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'origin_price']],[[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'origin_price']]]],[1,'']])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'f24'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_89=true;
var x=['./new_components/poi-list/poi-list-item/product/product.wxml'];d_[x[0]]={}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./new_components/poi-list/poi-list-item/product/product.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',36,'data-index',1,'data-scheme',2,'data-skuid',3,'data-spuid',4],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',41,e,s,gg)
var cF=_mz(z,'lazyload-image',['height',42,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(oD,cF)
var hG=_n('view')
_rz(z,hG,'class',47,e,s,gg)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,48,e,s,gg)){fE.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',49,e,s,gg)
var cI=_oz(z,50,e,s,gg)
_(oH,cI)
_(fE,oH)
}
fE.wxXCkey=1
_(oB,oD)
var oJ=_n('view')
_rz(z,oJ,'class',51,e,s,gg)
var lK=_oz(z,52,e,s,gg)
_(oJ,lK)
_(oB,oJ)
var xC=_v()
_(oB,xC)
if(_oz(z,53,e,s,gg)){xC.wxVkey=1
var aL=_mz(z,'unify-price',['identify',54,'priceScene',1,'saleFontSize',2,'unifyPrice',3],[],e,s,gg)
_(xC,aL)
}
else{xC.wxVkey=2
var tM=_mz(z,'flash-price',['originPrice',58,'price',1,'size',2],[],e,s,gg)
_(xC,tM)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var cM5B=_v()
_(r,cM5B)
if(_oz(z,0,e,s,gg)){cM5B.wxVkey=1
var oN5B=_mz(z,'scroll-view',['scrollX',-1,'class',1,'scrollLeft',1],[],e,s,gg)
var lO5B=_n('view')
_rz(z,lO5B,'style',3,e,s,gg)
_(oN5B,lO5B)
var aP5B=_v()
_(oN5B,aP5B)
var tQ5B=function(bS5B,eR5B,oT5B,gg){
var oV5B=_n('view')
_rz(z,oV5B,'class',7,bS5B,eR5B,gg)
var fW5B=_mz(z,'midas-simple',['bind:impressionend',8,'callbackParams',1,'catchtap',2,'data-catid',3,'data-codes',4,'data-index',5,'data-poi',6,'data-poiid',7,'data-poiindex',8,'data-scheme',9,'data-skuid',10,'data-spuid',11,'groupName',12],[],bS5B,eR5B,gg)
var cX5B=_v()
_(fW5B,cX5B)
if(_oz(z,21,bS5B,eR5B,gg)){cX5B.wxVkey=1
var hY5B=_mz(z,'midas',['adidx',22,'clickExtra',1,'env',2,'extra',3,'feedback',4,'impressionExtra',5,'serverType',6],[],bS5B,eR5B,gg)
var oZ5B=_v()
_(hY5B,oZ5B)
var c15B=_oz(z,30,bS5B,eR5B,gg)
var o25B=_gd(x[0],c15B,e_,d_)
if(o25B){
var l35B=_1z(z,29,bS5B,eR5B,gg) || {}
var cur_globalf=gg.f
oZ5B.wxXCkey=3
o25B(l35B,l35B,oZ5B,gg)
gg.f=cur_globalf
}
else _w(c15B,x[0],1,1028)
_(cX5B,hY5B)
}
else{cX5B.wxVkey=2
var a45B=_v()
_(cX5B,a45B)
var t55B=_oz(z,32,bS5B,eR5B,gg)
var e65B=_gd(x[0],t55B,e_,d_)
if(e65B){
var b75B=_1z(z,31,bS5B,eR5B,gg) || {}
var cur_globalf=gg.f
a45B.wxXCkey=3
e65B(b75B,b75B,a45B,gg)
gg.f=cur_globalf
}
else _w(t55B,x[0],1,1107)
}
cX5B.wxXCkey=1
cX5B.wxXCkey=3
_(oV5B,fW5B)
_(oT5B,oV5B)
return oT5B
}
aP5B.wxXCkey=4
_2z(z,5,tQ5B,e,s,gg,aP5B,'product','index','{{index}}')
var o85B=_n('view')
_rz(z,o85B,'style',33,e,s,gg)
_(oN5B,o85B)
_(cM5B,oN5B)
}
cM5B.wxXCkey=1
cM5B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_89";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['new_components/poi-list/poi-list-item/product/product.wxml'] = [$gwx_XC_89, './new_components/poi-list/poi-list-item/product/product.wxml'];else __wxAppCode__['new_components/poi-list/poi-list-item/product/product.wxml'] = $gwx_XC_89( './new_components/poi-list/poi-list-item/product/product.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['new_components/poi-list/poi-list-item/product/product.wxss'] = setCssToHead([".",[1],"tag{align-items:center;background-image:linear-gradient(45deg,#ff624a,#ff8a71);border-radius:0 ",[0,8]," 0 ",[0,12],";bottom:",[0,0],";color:#fff;display:flex;font-size:",[0,20],";height:",[0,32],";justify-content:center;left:",[0,0],";letter-spacing:",[0,.8],";line-height:",[0,32],";padding-left:",[0,8],";padding-right:",[0,8],";position:absolute;width:auto}\n.",[1],"product-area{position:relative}\n.",[1],"product-container{margin-top:",[0,10],";overflow:hidden;white-space:nowrap;width:100%}\n.",[1],"product-content{padding-left:",[0,192],";padding-right:",[0,33],"}\n.",[1],"product-item{display:inline-block;margin-right:",[0,16],";width:",[0,180],"}\n.",[1],"product-image{display:block}\n.",[1],"gray-background,.",[1],"product-image{background:rgba(0,0,0,.02);border-radius:",[0,12],";height:",[0,134],";width:",[0,180],"}\n.",[1],"gray-background{left:0;position:absolute;top:0}\n.",[1],"product-name{color:#33312d;display:block;font-size:",[0,24],";line-height:",[0,30],";margin-bottom:",[0,5],";margin-top:",[0,8],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,180],"}\n",],undefined,{path:"./new_components/poi-list/poi-list-item/product/product.wxss"});
}