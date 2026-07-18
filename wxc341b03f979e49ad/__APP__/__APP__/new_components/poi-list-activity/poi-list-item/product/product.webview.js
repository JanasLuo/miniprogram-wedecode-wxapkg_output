$gwx_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_86 || [];
function gz$gwx_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'products']],[3,'length']],[1,0]])
Z([3,'product-container'])
Z([[7],[3,'scrollLeftPos']])
Z([3,'product'])
Z([[7],[3,'products']])
Z([[7],[3,'index']])
Z([3,'product-item'])
Z([3,'reportProductView'])
Z(z[5])
Z([3,'onClickProduct'])
Z([[7],[3,'catid']])
Z([[7],[3,'codes']])
Z(z[5])
Z([[7],[3,'poi']])
Z([[7],[3,'poiIdStr']])
Z([[7],[3,'poiid']])
Z([[7],[3,'poiindex']])
Z([[6],[[7],[3,'product']],[3,'sku_id']])
Z([[6],[[7],[3,'product']],[3,'spu_id']])
Z([3,'product-list'])
Z([3,'30'])
Z([[7],[3,'visibleArea']])
Z([[2,'&&'],[[6],[[7],[3,'poi']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'poi']],[3,'ad_type']],[1,0]]])
Z(z[5])
Z([3,'event_id\x3db_waimai_uoan47l1_mc'])
Z([[7],[3,'env']])
Z([a,[[7],[3,'adExtra']],[3,'\x26spu_id\x3d'],[[2,'||'],[[6],[[7],[3,'product']],[3,'spu_id']],[1,'']],[3,'\x26spu_index\x3d'],z[5]])
Z([[6],[[7],[3,'poi']],[3,'_chargeInfoWithFeExtra']])
Z([3,'event_id\x3db_waimai_uoan47l1_mv'])
Z([3,'meituan_waimai'])
Z([[9],[[9],[[8],'item',[[7],[3,'product']]],[[8],'index',[[7],[3,'index']]]],[[8],'isNewLanding',[[7],[3,'isNewLanding']]]])
Z(z[6])
Z(z[30])
Z(z[6])
Z([3,'width: 16rpx;height: 100%; display:inline-block;'])
Z(undefined)
Z(z[6])
Z([a,[3,'observer'],z[5]])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([3,'product-area'])
Z([1,158])
Z([1,'display: block;border-radius: 8rpx;background: rgba(51,49,45,0.03);overflow:hidden;'])
Z([3,'aspectFit'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[[7],[3,'defaltImg']]])
Z([1,210])
Z([3,'gray-background'])
Z([[6],[[7],[3,'item']],[3,'tag_info']])
Z([[2,'?:'],[[7],[3,'isNewLanding']],[1,'tag-people'],[1,'tag']])
Z([a,[[6],[[7],[3,'item']],[3,'tag_info']]])
Z([3,'product-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'origin_price']],[[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'origin_price']]]],[1,'']])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'f24'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_86=true;
var x=['./new_components/poi-list-activity/poi-list-item/product/product.wxml'];d_[x[0]]={}
d_[x[0]]["product-item"]=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
var b=x[0]+':product-item'
r.wxVkey=b
gg.f=$gdc(f_["./new_components/poi-list-activity/poi-list-item/product/product.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',37,'data-index',1,'data-scheme',2,'data-skuid',3,'data-spuid',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',42,e,s,gg)
var fE=_mz(z,'lazyload-image',['height',43,'imageStyle',1,'imgMode',2,'imgSrc',3,'width',4],[],e,s,gg)
_(xC,fE)
var cF=_n('view')
_rz(z,cF,'class',48,e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,49,e,s,gg)){oD.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',50,e,s,gg)
var oH=_oz(z,51,e,s,gg)
_(hG,oH)
_(oD,hG)
}
oD.wxXCkey=1
_(oB,xC)
var cI=_n('view')
_rz(z,cI,'class',52,e,s,gg)
var oJ=_oz(z,53,e,s,gg)
_(cI,oJ)
_(oB,cI)
var lK=_mz(z,'flash-price',['originPrice',54,'price',1,'size',2],[],e,s,gg)
_(oB,lK)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_86_1()
var eN2B=_v()
_(r,eN2B)
if(_oz(z,0,e,s,gg)){eN2B.wxVkey=1
var bO2B=_mz(z,'scroll-view',['scrollX',-1,'class',1,'scrollLeft',1],[],e,s,gg)
var oP2B=_v()
_(bO2B,oP2B)
var xQ2B=function(fS2B,oR2B,cT2B,gg){
var oV2B=_n('view')
_rz(z,oV2B,'class',6,fS2B,oR2B,gg)
var cW2B=_mz(z,'midas-simple',['bind:impressionend',7,'callbackParams',1,'catchtap',2,'data-catid',3,'data-codes',4,'data-index',5,'data-poi',6,'data-poi-id-str',7,'data-poiid',8,'data-poiindex',9,'data-skuid',10,'data-spuid',11,'groupName',12,'paddingLeft',13,'visibleArea',14],[],fS2B,oR2B,gg)
var oX2B=_v()
_(cW2B,oX2B)
if(_oz(z,22,fS2B,oR2B,gg)){oX2B.wxVkey=1
var lY2B=_mz(z,'midas',['adidx',23,'clickExtra',1,'env',2,'extra',3,'feedback',4,'impressionExtra',5,'serverType',6],[],fS2B,oR2B,gg)
var aZ2B=_v()
_(lY2B,aZ2B)
var t12B=_oz(z,31,fS2B,oR2B,gg)
var e22B=_gd(x[0],t12B,e_,d_)
if(e22B){
var b32B=_1z(z,30,fS2B,oR2B,gg) || {}
var cur_globalf=gg.f
aZ2B.wxXCkey=3
e22B(b32B,b32B,aZ2B,gg)
gg.f=cur_globalf
}
else _w(t12B,x[0],1,1002)
_(oX2B,lY2B)
}
else{oX2B.wxVkey=2
var o42B=_v()
_(oX2B,o42B)
var x52B=_oz(z,33,fS2B,oR2B,gg)
var o62B=_gd(x[0],x52B,e_,d_)
if(o62B){
var f72B=_1z(z,32,fS2B,oR2B,gg) || {}
var cur_globalf=gg.f
o42B.wxXCkey=3
o62B(f72B,f72B,o42B,gg)
gg.f=cur_globalf
}
else _w(x52B,x[0],1,1095)
}
oX2B.wxXCkey=1
oX2B.wxXCkey=3
_(oV2B,cW2B)
_(cT2B,oV2B)
return cT2B
}
oP2B.wxXCkey=4
_2z(z,4,xQ2B,e,s,gg,oP2B,'product','index','{{index}}')
var c82B=_n('view')
_rz(z,c82B,'style',34,e,s,gg)
_(bO2B,c82B)
_(eN2B,bO2B)
}
eN2B.wxXCkey=1
eN2B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['new_components/poi-list-activity/poi-list-item/product/product.wxml'] = [$gwx_XC_86, './new_components/poi-list-activity/poi-list-item/product/product.wxml'];else __wxAppCode__['new_components/poi-list-activity/poi-list-item/product/product.wxml'] = $gwx_XC_86( './new_components/poi-list-activity/poi-list-item/product/product.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['new_components/poi-list-activity/poi-list-item/product/product.wxss'] = setCssToHead([".",[1],"tag{align-items:center;background-image:linear-gradient(-45deg,#ff7650,#f93838);border-radius:2px;color:#fff;display:flex;height:",[0,28],";justify-content:center;left:",[0,0],";letter-spacing:",[0,.8],";line-height:",[0,26],";opacity:.9;padding-left:",[0,6],";padding-right:",[0,6],";width:auto}\n.",[1],"tag,.",[1],"tag-people{bottom:",[0,0],";font-size:",[0,20],";position:absolute}\n.",[1],"tag-people{background-image:linear-gradient(4deg,#ffe8e8,#fee);border-radius:",[0,4],";border-radius:0 ",[0,4]," ",[0,4]," 0;color:#ff4646;display:inline;font-weight:500;left:",[0,62],";line-height:",[0,28],";padding-right:",[0,8],"}\n.",[1],"tag-people::before{background:url(\x22https://p0.meituan.net/waimaiwxapp/534e9d373a3550de86f070280fe0c7393253.png\x22) 0 0 no-repeat;background-color:#ffe8e8;background-size:",[0,62]," auto;content:\x22\x22;height:",[0,32],";left:",[0,-62],";position:absolute;top:-2px;width:",[0,62],"}\n.",[1],"product-area{position:relative}\n.",[1],"product-container{margin-top:",[0,10],";overflow:hidden;white-space:nowrap;width:100%}\n.",[1],"product-content{padding-left:",[0,192],";padding-right:",[0,33],"}\n.",[1],"product-item{display:inline-block;margin-right:",[0,16],";width:",[0,210],"}\n.",[1],"product-image{display:block}\n.",[1],"gray-background,.",[1],"product-image{background:rgba(51,49,45,.03);border-radius:",[0,8],";height:",[0,158],";width:",[0,210],"}\n.",[1],"gray-background{left:0;position:absolute;top:0}\n.",[1],"product-name{color:#33312d;display:block;font-size:",[0,24],";line-height:",[0,30],";margin-bottom:",[0,4],";margin-top:",[0,8],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,210],"}\n",],undefined,{path:"./new_components/poi-list-activity/poi-list-item/product/product.wxss"});
}