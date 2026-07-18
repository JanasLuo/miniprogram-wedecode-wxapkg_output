$gwx46_XC_129=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_129 || [];
function gz$gwx46_XC_129_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_129_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_129_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_129_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'snapshot-container'])
Z([3,'snapshot-tips'])
Z([3,'您现在看的是交易快照，交易快照包含订单创建时的商品内容，商户将按照快照中记录的内容为您提供服务。发生交易争议时，该交易快照可作为判断依据。'])
Z([[12],[[6],[[7],[3,'utils']],[3,'formatPriceToYuan']],[[5],[[5],[[6],[[7],[3,'product']],[3,'price']]],[1,true]]])
Z([[7],[3,'poi']])
Z([[6],[[7],[3,'product']],[3,'productId']])
Z(z[4])
Z([[7],[3,'orderId']])
Z([[2,'&&'],[[6],[[7],[3,'product']],[3,'skuItemList']],[[2,'>'],[[6],[[6],[[7],[3,'product']],[3,'skuItemList']],[3,'length']],[1,0]]])
Z([3,'1'])
Z([[6],[[7],[3,'product']],[3,'skuItemList']])
Z([1,true])
Z([1,'套餐详情'])
Z([[2,'&&'],[[6],[[7],[3,'product']],[3,'reminder']],[[6],[[6],[[7],[3,'product']],[3,'reminder']],[3,'length']]])
Z([[6],[[7],[3,'product']],[3,'reminder']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_129_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_129_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_129=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_129=true;
var x=['./pepper/pages/order/pages/orderSnapshot/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_129_1()
var bWXE=_n('view')
_rz(z,bWXE,'class',0,e,s,gg)
var f1XE=_n('view')
_rz(z,f1XE,'class',1,e,s,gg)
var c2XE=_oz(z,2,e,s,gg)
_(f1XE,c2XE)
_(bWXE,f1XE)
var h3XE=_n('goodInfo')
_rz(z,h3XE,'price',3,e,s,gg)
_(bWXE,h3XE)
var oXXE=_v()
_(bWXE,oXXE)
if(_oz(z,4,e,s,gg)){oXXE.wxVkey=1
var o4XE=_mz(z,'shopDesc',['dealId',5,'info',1,'orderId',2],[],e,s,gg)
_(oXXE,o4XE)
}
var xYXE=_v()
_(bWXE,xYXE)
if(_oz(z,8,e,s,gg)){xYXE.wxVkey=1
var c5XE=_mz(z,'product-set-meal-detail',['data-index',9,'detailList',1,'isForDetail',2,'title',3],[],e,s,gg)
_(xYXE,c5XE)
}
var oZXE=_v()
_(bWXE,oZXE)
if(_oz(z,13,e,s,gg)){oZXE.wxVkey=1
var o6XE=_n('tip')
_rz(z,o6XE,'terms',14,e,s,gg)
_(oZXE,o6XE)
}
oXXE.wxXCkey=1
oXXE.wxXCkey=3
xYXE.wxXCkey=1
xYXE.wxXCkey=3
oZXE.wxXCkey=1
oZXE.wxXCkey=3
_(r,bWXE)
var l7XE=_n('weapp-comp-privacy')
_(r,l7XE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_129";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_129();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/orderSnapshot/index.wxml'] = [$gwx46_XC_129, './pepper/pages/order/pages/orderSnapshot/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/orderSnapshot/index.wxml'] = $gwx46_XC_129( './pepper/pages/order/pages/orderSnapshot/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/pages/order/pages/orderSnapshot/index.wxss'] = setCssToHead([[2,"./pepper/common/commonStyle.wxss"],[2,"./pepper/app.wxss"],"body{background:#f4f4f4}\n.",[1],"snapshot-container{box-sizing:border-box;overflow-y:scroll;padding:0 ",[0,24]," ",[0,40],";width:100vw}\n.",[1],"snapshot-container .",[1],"snapshot-tips{background:#fff1ec;border-radius:",[0,8],";color:#ff4b10;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-top:",[0,20],";padding:",[0,12]," ",[0,24],";text-align:justify}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pepper/pages/order/pages/orderSnapshot/index.wxss:1:260)",{path:"./pepper/pages/order/pages/orderSnapshot/index.wxss"});
}