$gwx102_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_39 || [];
function gz$gwx102_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'section content-section'])
Z([3,'description description-text'])
Z([a,[1,'填写想买的商品']])
Z([1,true])
Z([3,'handleDescriptionBlur'])
Z([3,'handleDescriptionFocus'])
Z([3,'handleDescriptionInput'])
Z([3,'description description-textarea'])
Z([[6],[[7],[3,'contentSection']],[3,'focus']])
Z([[2,'-'],[1,1]])
Z([[2,'||'],[[2,'-'],[[6],[[6],[[7],[3,'previewData']],[3,'purchaseCategory']],[3,'cancel']],[[7],[3,'debounceInput']]],[[6],[[7],[3,'contentSection']],[3,'placeholder']]])
Z([[6],[[7],[3,'contentSection']],[3,'description']])
Z([[6],[[7],[3,'contentSection']],[3,'exceed']])
Z([3,'over-tips'])
Z([a,[3,' 字数超出限制('],[[6],[[6],[[7],[3,'contentSection']],[3,'description']],[3,'length']],[3,'/'],[[6],[[7],[3,'contentSection']],[3,'maxLength']],[3,') ']])
Z([[6],[[6],[[7],[3,'previewData']],[3,'purchaseCategory']],[3,'safetyTips']])
Z([3,'security-tip'])
Z([3,'https://p1.meituan.net/paotui/ku6m4r02rms.png'])
Z([a,[[6],[[6],[[7],[3,'previewData']],[3,'purchaseCategory']],[3,'safetyTips']]])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_39=true;
var x=['./paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_39_1()
var oD7=_n('view')
_rz(z,oD7,'class',0,e,s,gg)
var lG7=_n('view')
_rz(z,lG7,'class',1,e,s,gg)
var aH7=_n('text')
var tI7=_oz(z,2,e,s,gg)
_(aH7,tI7)
_(lG7,aH7)
_(oD7,lG7)
var eJ7=_mz(z,'textarea',['autoHeight',3,'bind:blur',1,'bind:focus',2,'bind:input',3,'class',4,'focus',5,'maxlength',6,'placeholder',7,'value',8],[],e,s,gg)
_(oD7,eJ7)
var cE7=_v()
_(oD7,cE7)
if(_oz(z,12,e,s,gg)){cE7.wxVkey=1
var bK7=_n('view')
_rz(z,bK7,'class',13,e,s,gg)
var oL7=_oz(z,14,e,s,gg)
_(bK7,oL7)
_(cE7,bK7)
}
var xM7=_n('category-label')
_(oD7,xM7)
var oF7=_v()
_(oD7,oF7)
if(_oz(z,15,e,s,gg)){oF7.wxVkey=1
var oN7=_n('view')
_rz(z,oN7,'class',16,e,s,gg)
var fO7=_n('image')
_rz(z,fO7,'src',17,e,s,gg)
_(oN7,fO7)
var cP7=_n('text')
var hQ7=_oz(z,18,e,s,gg)
_(cP7,hQ7)
_(oN7,cP7)
_(oF7,oN7)
}
cE7.wxXCkey=1
oF7.wxXCkey=1
oF7.wxXCkey=3
_(r,oD7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'] = [$gwx102_XC_39, './paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/components/goodDiscription/index.wxml'] = $gwx102_XC_39( './paotui/order/pages/orderBuy/components/goodDiscription/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/order/pages/orderBuy/components/goodDiscription/index.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"placeholder{color:#c1c1c1}\n.",[1],"label-text{color:#333;font-size:",[0,32],";line-height:",[0,45],"}\n.",[1],"type-text{color:#333}\n.",[1],"placeholder-text,.",[1],"type-text{font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"placeholder-text{color:#999}\n.",[1],"highligh-tip{color:#ff8c28;font-size:",[0,24],";line-height:",[0,33],"}\n.",[1],"line-1{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"flex-grow{flex:1}\n.",[1],"icon-more{background:url(\x22//p1.meituan.net/paotui/kd058n0cjwc.png\x22) no-repeat 50%/cover;height:",[0,30],";width:",[0,30],"}\n.",[1],"error-tip{color:#fb4e44;font-size:",[0,24],"}\n.",[1],"mr{margin-left:auto}\n.",[1],"mr12{margin-right:",[0,12],"}\n.",[1],"mr6{margin-right:",[0,6],"}\n.",[1],"section{background:#fff;border-radius:",[0,3],";box-shadow:0 0 10px 0 rgba(0,0,0,.06);box-sizing:border-box;margin-bottom:",[0,20],";margin-left:",[0,20],";margin-right:",[0,20],";position:relative}\n.",[1],"content-section{border-radius:",[0,12],";box-shadow:0 ",[0,2]," ",[0,12]," 0 hsla(0,0%,8%,.1);display:flex;flex-direction:column;margin-top:",[0,42],";min-height:",[0,240],";padding-bottom:",[0,30],";padding-top:",[0,30],"}\n.",[1],"content-section .",[1],"over-tips{color:#ff4d2f;font-size:",[0,24],";margin-top:",[0,30],";text-align:center}\n.",[1],"content-section .",[1],"description{line-height:1.5;margin-left:",[0,30],";padding-bottom:",[0,24],";position:relative;width:",[0,650],";word-break:wrap}\n.",[1],"content-section .",[1],"description.",[1],"description-text{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600;line-height:",[0,56],"}\n.",[1],"content-section .",[1],"description-textarea{font-size:",[0,32],";line-height:",[0,45],";margin-bottom:0;max-height:",[0,198],";min-height:",[0,198],";padding-bottom:",[0,0],"}\n.",[1],"security-tip{align-items:flex-start;background:#fff7e8;border-radius:",[0,12],";display:flex;margin:",[0,30]," ",[0,30]," 0;padding:",[0,18]," ",[0,30],"}\n.",[1],"security-tip wx-image{height:",[0,24],";margin:",[0,5]," ",[0,12]," 0 0;width:",[0,24],"}\n.",[1],"security-tip wx-text{color:#333;flex:1;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,33],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/order/pages/orderBuy/components/goodDiscription/index.wxss:1:734)",{path:"./paotui/order/pages/orderBuy/components/goodDiscription/index.wxss"});
}