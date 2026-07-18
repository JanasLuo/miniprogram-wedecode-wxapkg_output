$gwx102_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_44 || [];
function gz$gwx102_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'submit'])
Z([3,'toggleFeeDetail'])
Z([3,'clickSubmit'])
Z([3,'submit-footer'])
Z([[6],[[6],[[7],[3,'previewData']],[3,'couponPreviewView']],[3,'amount']])
Z([[7],[3,'distanceStr']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'previewData']],[3,'deliveryFeeView']],[[6],[[6],[[7],[3,'previewData']],[3,'deliveryFeeView']],[3,'extraFeeReason']]],[1,'']])
Z([[6],[[7],[3,'footer']],[3,'price']])
Z([[6],[[7],[3,'feeDetail']],[3,'show']])
Z([3,'feeDetailClose'])
Z(z[9])
Z([[2,'?:'],[[6],[[7],[3,'feeDetail']],[3,'show']],[1,'bottom: calc(114rpx + env(safe-area-inset-bottom))'],[1,'bottom: 0rpx']])
Z([1,false])
Z(z[8])
Z([[6],[[7],[3,'feeDetail']],[3,'slideStatus']])
Z([3,'跑腿费明细'])
Z([1,true])
Z(z[16])
Z([3,'slideLeft'])
Z([3,'slideContent'])
Z([[6],[[7],[3,'feeDetail']],[3,'sections']])
Z([3,'debounce'])
Z([3,'price-rule'])
Z([3,'clickPriceRule-1000'])
Z([3,'slideRight'])
Z([3,'查看计价规则'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/paotui/klrmcpzp4d9.png'])
Z([3,'width: 28rpx; height: 28rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_44=true;
var x=['./paotui/order/pages/orderBuy/components/submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_44_1()
var fE0=_n('view')
var cF0=_n('view')
_rz(z,cF0,'class',0,e,s,gg)
var hG0=_mz(z,'new-submit-footer',['bind:show-price',1,'bind:submit',1,'class',2,'discount',3,'distance',4,'extraFeeReason',5,'price',6,'toggleArrow',7],[],e,s,gg)
_(cF0,hG0)
_(fE0,cF0)
var oH0=_mz(z,'foot-slide',['bind:click-bg',9,'bind:click-cancel',1,'footSlideStyle',2,'hasSubmit',3,'show',4,'slideStatus',5,'title',6,'useCustomLeft',7,'useCustomRight',8],[],e,s,gg)
var cI0=_n('view')
_rz(z,cI0,'slot',18,e,s,gg)
_(oH0,cI0)
var oJ0=_n('view')
_rz(z,oJ0,'slot',19,e,s,gg)
var lK0=_n('fee-detail')
_rz(z,lK0,'sections',20,e,s,gg)
_(oJ0,lK0)
var aL0=_mz(z,'view',['bind:tap',21,'class',1,'data-tap-method',2,'slot',3],[],e,s,gg)
var tM0=_n('view')
var eN0=_oz(z,25,e,s,gg)
_(tM0,eN0)
_(aL0,tM0)
var bO0=_mz(z,'image',['mode',26,'src',1,'style',2],[],e,s,gg)
_(aL0,bO0)
_(oJ0,aL0)
_(oH0,oJ0)
_(fE0,oH0)
_(r,fE0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/submit/index.wxml'] = [$gwx102_XC_44, './paotui/order/pages/orderBuy/components/submit/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/submit/index.wxml'] = $gwx102_XC_44( './paotui/order/pages/orderBuy/components/submit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/order/pages/orderBuy/components/submit/index.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"placeholder{color:#c1c1c1}\n.",[1],"label-text{color:#333;font-size:",[0,32],";line-height:",[0,45],"}\n.",[1],"type-text{color:#333}\n.",[1],"placeholder-text,.",[1],"type-text{font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"placeholder-text{color:#999}\n.",[1],"highligh-tip{color:#ff8c28;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"line-1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"flex-grow{flex:1}\n.",[1],"icon-more{background:url(\x22//p1.meituan.net/paotui/kd058n0cjwc.png\x22) no-repeat 50%/cover;height:",[0,30],";width:",[0,30],"}\n.",[1],"error-tip{color:#fb4e44;font-size:",[0,24],"}\n.",[1],"mr{margin-left:auto}\n.",[1],"mr12{margin-right:",[0,12],"}\n.",[1],"mr6{margin-right:",[0,6],"}\n.",[1],"section{background:#fff;border-radius:",[0,3],";box-shadow:0 0 10px 0 rgba(0,0,0,.06);box-sizing:border-box;margin-bottom:",[0,20],";margin-left:",[0,20],";margin-right:",[0,20],";position:relative}\n.",[1],"content-section{border-radius:",[0,12],";box-shadow:0 ",[0,2]," ",[0,12]," 0 hsla(0,0%,8%,.1);display:flex;flex-direction:column;margin-top:",[0,42],";min-height:",[0,240],";padding-bottom:",[0,30],";padding-top:",[0,30],"}\n.",[1],"content-section .",[1],"over-tips{color:#ff4d2f;font-size:",[0,24],";margin-top:",[0,30],";text-align:center}\n.",[1],"submit{bottom:0;position:fixed;z-index:1110}\n.",[1],"submit,.",[1],"submit-footer{width:100%}\n.",[1],"price-rule{align-items:center;color:#999;display:flex;font-size:",[0,28],";height:",[0,90],";justify-content:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/order/pages/orderBuy/components/submit/index.wxss:1:734)",{path:"./paotui/order/pages/orderBuy/components/submit/index.wxss"});
}