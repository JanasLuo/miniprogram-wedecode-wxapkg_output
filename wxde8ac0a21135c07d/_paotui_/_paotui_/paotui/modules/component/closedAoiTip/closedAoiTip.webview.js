$gwx102_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_11 || [];
function gz$gwx102_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showComponent']])
Z([a,[3,'closed_aoi_address_tipWrapper '],[[2,'?:'],[[2,'==='],[[7],[3,'arrowDirection']],[[6],[[7],[3,'ArrowDirection']],[3,'BOTTOM']]],[1,'bottomPadding'],[1,'topPadding']]])
Z([a,[3,'closed_aoi_address_tip '],[[2,'?:'],[[2,'==='],[[7],[3,'tipStatus']],[[6],[[7],[3,'TipStatus']],[3,'HAS_SELECTED']]],[1,'selected'],[1,'']]])
Z([3,'closed_aoi_address_tip-text'])
Z([a,[[6],[[7],[3,'componentData']],[3,'toolTip']]])
Z([3,'debounce'])
Z([3,'closed_aoi_address_tip-button'])
Z([3,'onChoose-1000'])
Z([a,[[6],[[7],[3,'componentData']],[3,'chooseButtonTip']]])
Z([[7],[3,'showArrow']])
Z([a,[3,'closed_aoi_address_tip-arrow '],[[2,'?:'],[[2,'==='],[[7],[3,'arrowDirection']],[[6],[[7],[3,'ArrowDirection']],[3,'BOTTOM']]],[1,'bottom'],[1,'top']]])
Z([[6],[[6],[[7],[3,'ARROW_ICON_URL']],[[7],[3,'arrowDirection']]],[[7],[3,'tipStatus']]])
Z([[7],[3,'arrowStyle']])
Z([3,'onSlideCancel'])
Z([3,'onSlideConfirm'])
Z([[7],[3,'businessType']])
Z([[6],[[7],[3,'componentData']],[3,'slideLeftBtnText']])
Z([[6],[[7],[3,'componentData']],[3,'slideRightBtnText']])
Z([[6],[[7],[3,'componentData']],[3,'recommendAddressList']])
Z([[7],[3,'selectedRecommendAddress']])
Z([[2,'==='],[[6],[[7],[3,'curRecommendSlide']],[3,'type']],[[6],[[7],[3,'SlideType']],[3,'FIRST']]])
Z([[7],[3,'tipStatus']])
Z([[6],[[7],[3,'componentData']],[3,'slideTitle']])
Z([[6],[[7],[3,'SlideType']],[3,'FIRST']])
Z([[7],[3,'windowSource']])
Z([[2,'==='],[[7],[3,'addressHitType']],[[6],[[7],[3,'AddressHitType']],[3,'FETCH_RECIPIENT']]])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[6],[[7],[3,'componentData']],[3,'extraSlideLeftBtnText']])
Z([[6],[[7],[3,'componentData']],[3,'extraSlideRightBtnText']])
Z([[6],[[7],[3,'componentData']],[3,'extraRecommendAddressList']])
Z([[7],[3,'extraSelectedRecommendAddress']])
Z([[2,'==='],[[6],[[7],[3,'curRecommendSlide']],[3,'type']],[[6],[[7],[3,'SlideType']],[3,'LAST']]])
Z(z[21])
Z([[6],[[7],[3,'componentData']],[3,'extraSlideTitle']])
Z([[6],[[7],[3,'SlideType']],[3,'LAST']])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_11=true;
var x=['./paotui/modules/component/closedAoiTip/closedAoiTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_11_1()
var h3N=_v()
_(r,h3N)
if(_oz(z,0,e,s,gg)){h3N.wxVkey=1
var o4N=_n('view')
_rz(z,o4N,'class',1,e,s,gg)
var o6N=_n('view')
_rz(z,o6N,'class',2,e,s,gg)
var a8N=_n('text')
_rz(z,a8N,'class',3,e,s,gg)
var t9N=_oz(z,4,e,s,gg)
_(a8N,t9N)
_(o6N,a8N)
var e0N=_mz(z,'view',['bind:tap',5,'class',1,'data-tap-method',2],[],e,s,gg)
var bAO=_oz(z,8,e,s,gg)
_(e0N,bAO)
_(o6N,e0N)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,9,e,s,gg)){l7N.wxVkey=1
var oBO=_mz(z,'image',['class',10,'src',1,'style',2],[],e,s,gg)
_(l7N,oBO)
}
l7N.wxXCkey=1
l7N.wxXCkey=3
_(o4N,o6N)
var xCO=_mz(z,'closed-aoi-recommend-slide',['bind:cancel',13,'bind:confirm',1,'businessType',2,'controlBtnLeftText',3,'controlBtnRightText',4,'list',5,'selectedRecommendAddress',6,'show',7,'tipStatus',8,'title',9,'type',10,'windowSource',11],[],e,s,gg)
_(o4N,xCO)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,25,e,s,gg)){c5N.wxVkey=1
var oDO=_mz(z,'closed-aoi-recommend-slide',['bind:cancel',26,'bind:confirm',1,'businessType',2,'controlBtnLeftText',3,'controlBtnRightText',4,'list',5,'selectedRecommendAddress',6,'show',7,'tipStatus',8,'title',9,'type',10,'windowSource',11],[],e,s,gg)
_(c5N,oDO)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
_(h3N,o4N)
}
h3N.wxXCkey=1
h3N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/closedAoiTip/closedAoiTip.wxml'] = [$gwx102_XC_11, './paotui/modules/component/closedAoiTip/closedAoiTip.wxml'];else __wxAppCode__['paotui/modules/component/closedAoiTip/closedAoiTip.wxml'] = $gwx102_XC_11( './paotui/modules/component/closedAoiTip/closedAoiTip.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/closedAoiTip/closedAoiTip.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"closed_aoi_address_tipWrapper.",[1],"bottomPadding{padding-bottom:",[0,18],"}\n.",[1],"closed_aoi_address_tipWrapper.",[1],"topPadding{padding-top:",[0,12],"}\n.",[1],"closed_aoi_address_tip{align-items:center;background:#fff7e8;border-radius:",[0,12],";display:flex;justify-content:space-between;padding:",[0,12],";position:relative}\n.",[1],"closed_aoi_address_tip-text{-webkit-box-orient:vertical;-webkit-line-clamp:2;color:#ff6a00;display:-webkit-box;flex:1;font-size:",[0,24],";margin-right:",[0,20],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"closed_aoi_address_tip-button{align-items:center;background:#ffd100;border-radius:",[0,6],";box-sizing:border-box;color:#222426;display:flex;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,40],";padding:0 ",[0,16],"}\n.",[1],"closed_aoi_address_tip-arrow{height:",[0,12],";left:",[0,88],";position:absolute;width:",[0,24],"}\n.",[1],"closed_aoi_address_tip-arrow.",[1],"bottom{bottom:",[0,-12],"}\n.",[1],"closed_aoi_address_tip-arrow.",[1],"top{top:",[0,-12],"}\n.",[1],"closed_aoi_address_tip.",[1],"selected .",[1],"closed_aoi_address_tip{background:#f6f6f6}\n.",[1],"closed_aoi_address_tip.",[1],"selected .",[1],"closed_aoi_address_tip-text{color:#666}\n.",[1],"closed_aoi_address_tip.",[1],"selected .",[1],"closed_aoi_address_tip-button{background:#f6f6f6;border:",[0,1]," solid #d3d3d3;color:#333}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/closedAoiTip/closedAoiTip.wxss:1:734)",{path:"./paotui/modules/component/closedAoiTip/closedAoiTip.wxss"});
}