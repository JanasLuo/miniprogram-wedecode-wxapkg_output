$gwx64_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_15 || [];
function gz$gwx64_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'caution-area'])
Z([3,'caution-textarea-bg'])
Z([3,'caution-textarea-count'])
Z([a,[[6],[[7],[3,'currentValue']],[3,'length']],[3,' / 50']])
Z([3,'onConfirmCaution'])
Z([3,'onInputCaution'])
Z([3,'caution-textarea'])
Z([[7],[3,'focus']])
Z([3,'50'])
Z([[2,'||'],[[7],[3,'placeholder']],[1,'请输入备注，最多50个字，不支持额外代购其他物品哦']])
Z([[7],[3,'text']])
Z([[7],[3,'selects']])
Z([[7],[3,'index']])
Z([3,'onClickCautionSelect'])
Z([3,'caution-select ellipsis'])
Z([[7],[3,'item']])
Z([a,[[7],[3,'item']]])
Z([3,'ui-clear'])
Z(z[5])
Z([3,'ui-btn flex-center btn-caution'])
Z([3,'完成 '])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_15=true;
var x=['./sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_15_1()
var fWCB=_n('view')
_rz(z,fWCB,'class',0,e,s,gg)
var cXCB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,fWCB,gg);
var hYCB=_n('view')
_rz(z,hYCB,'class',1,e,s,gg)
var oZCB=_n('view')
_rz(z,oZCB,'class',2,e,s,gg)
_(hYCB,oZCB)
var c1CB=_n('view')
_rz(z,c1CB,'class',3,e,s,gg)
var o2CB=_oz(z,4,e,s,gg)
_(c1CB,o2CB)
_(hYCB,c1CB)
var l3CB=_mz(z,'textarea',['bindconfirm',5,'bindinput',1,'class',2,'focus',3,'maxlength',4,'placeholder',5,'value',6],[],e,s,gg)
_(hYCB,l3CB)
var a4CB=_v()
_(hYCB,a4CB)
var t5CB=function(b7CB,e6CB,o8CB,gg){
var o0CB=_mz(z,'view',['bindtap',14,'class',1,'data-item',2],[],b7CB,e6CB,gg)
var fADB=_oz(z,17,b7CB,e6CB,gg)
_(o0CB,fADB)
_(o8CB,o0CB)
return o8CB
}
a4CB.wxXCkey=2
_2z(z,12,t5CB,e,s,gg,a4CB,'item','index','{{index}}')
var cBDB=_n('view')
_rz(z,cBDB,'class',18,e,s,gg)
_(hYCB,cBDB)
_(fWCB,hYCB)
var hCDB=_mz(z,'button',['bindtap',19,'class',1],[],e,s,gg)
var oDDB=_oz(z,21,e,s,gg)
_(hCDB,oDDB)
_(fWCB,hCDB)
cXCB.pop()
_(r,fWCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'] = [$gwx64_XC_15, './sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'];else __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'] = $gwx64_XC_15( './sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxss'] = setCssToHead([[2,"./sub_medicine2/medicine2/app.wxss"],[2,"./sub_medicine2/medicine2/pages/wmp/app.wxss"],"body{background:#f4f4f4;color:#333;font-size:",[0,28],"}\n.",[1],"caution-area{background:#fff;padding:",[0,20]," 0 ",[0,30]," ",[0,30],"}\n.",[1],"caution-textarea-bg{background:#fafafa;border:",[0,1]," solid #dadada;box-sizing:border-box;height:",[0,260],";margin-right:",[0,30],"}\n.",[1],"textarea-placeholder{color:#999}\n.",[1],"caution-textarea{font-size:",[0,32],";height:",[0,140],";left:",[0,50],";position:absolute;top:",[0,46],";width:",[0,660],"}\n.",[1],"caution-textarea-count{color:#999;position:absolute;right:",[0,50],";top:",[0,226],"}\n.",[1],"caution-select{border:",[0,1]," solid #d7d7d7;border-radius:",[0,4],";box-sizing:border-box;color:#666;float:left;font-size:",[0,24],";height:",[0,58],";line-height:",[0,58],";margin:",[0,28]," ",[0,28]," 0 0;max-width:",[0,690],";padding:0 ",[0,20],"}\n.",[1],"btn-caution{border-radius:",[0,4],";font-size:",[0,36],";line-height:",[0,92],";margin:",[0,40]," ",[0,40]," 0}\n.",[1],"btn-caution::after{border:0}\n.",[1],"pick-caution{height:80%}\n.",[1],"toast-caution{top:40%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxss:1:2992)",{path:"./sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxss"});
}