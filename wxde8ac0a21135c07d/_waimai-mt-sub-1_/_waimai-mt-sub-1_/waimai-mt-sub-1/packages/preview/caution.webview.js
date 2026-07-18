$gwx66_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_1 || [];
function gz$gwx66_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'page-root'])
Z([3,'caution-area'])
Z([3,'caution-textarea-bg'])
Z([3,'caution-textarea-count'])
Z([a,[[6],[[7],[3,'currentValue']],[3,'length']],[3,' / 50']])
Z([3,'onConfirmCaution'])
Z([3,'onInputCaution'])
Z([3,'caution-textarea'])
Z([[7],[3,'focus']])
Z([3,'50'])
Z([3,'选择无接触配送，请在此备注。例：将商品挂家门口、放前台。如地址封闭管理时请电话联系'])
Z([[7],[3,'text']])
Z([[7],[3,'selects']])
Z([[7],[3,'index']])
Z([3,'onClickCautionSelect'])
Z([3,'caution-select ellipsis'])
Z([[7],[3,'item']])
Z([a,[[7],[3,'item']]])
Z([3,'ui-clear'])
Z(z[6])
Z([3,'ui-btn flex-center btn-caution'])
Z([3,' 完成 '])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_1=true;
var x=['./waimai-mt-sub-1/packages/preview/caution.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_1_1()
var tYC=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var eZC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,tYC,gg);
var b1C=_n('view')
_rz(z,b1C,'class',2,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',3,e,s,gg)
_(b1C,o2C)
var x3C=_n('view')
_rz(z,x3C,'class',4,e,s,gg)
var o4C=_oz(z,5,e,s,gg)
_(x3C,o4C)
_(b1C,x3C)
var f5C=_mz(z,'textarea',['bindconfirm',6,'bindinput',1,'class',2,'focus',3,'maxlength',4,'placeholder',5,'value',6],[],e,s,gg)
_(b1C,f5C)
var c6C=_v()
_(b1C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'view',['bindtap',15,'class',1,'data-item',2],[],c9C,o8C,gg)
var tCD=_oz(z,18,c9C,o8C,gg)
_(aBD,tCD)
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,13,h7C,e,s,gg,c6C,'item','index','{{index}}')
var eDD=_n('view')
_rz(z,eDD,'class',19,e,s,gg)
_(b1C,eDD)
_(tYC,b1C)
var bED=_mz(z,'button',['bindtap',20,'class',1],[],e,s,gg)
var oFD=_oz(z,22,e,s,gg)
_(bED,oFD)
_(tYC,bED)
eZC.pop()
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/preview/caution.wxml'] = [$gwx66_XC_1, './waimai-mt-sub-1/packages/preview/caution.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/preview/caution.wxml'] = $gwx66_XC_1( './waimai-mt-sub-1/packages/preview/caution.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-1/packages/preview/caution.wxss'] = setCssToHead([[2,"./waimai-mt-sub-1/app.wxss"],"body{background:#f4f4f4;color:#333;font-size:",[0,28],"}\n.",[1],"caution-area{background:#fff;padding:",[0,20]," 0 ",[0,30]," ",[0,30],"}\n.",[1],"caution-textarea-bg{background:#fafafa;border:",[0,1]," solid #dadada;box-sizing:border-box;height:",[0,260],";margin-right:",[0,30],"}\n.",[1],"textarea-placeholder{color:#999}\n.",[1],"caution-textarea{font-size:",[0,32],";height:",[0,140],";left:",[0,50],";position:absolute;top:",[0,46],";width:",[0,660],"}\n.",[1],"caution-textarea-count{color:#999;position:absolute;right:",[0,50],";top:",[0,226],"}\n.",[1],"caution-select{border:",[0,1]," solid #d7d7d7;border-radius:",[0,4],";box-sizing:border-box;color:#666;float:left;font-size:",[0,24],";height:",[0,58],";line-height:",[0,58],";margin:",[0,28]," ",[0,28]," 0 0;max-width:",[0,690],";padding:0 ",[0,20],"}\n.",[1],"btn-caution{border-radius:",[0,4],";font-size:",[0,36],";line-height:",[0,92],";margin:",[0,40]," ",[0,40]," 0}\n.",[1],"btn-caution:after{border:none}\n.",[1],"pick-caution{height:80%}\n.",[1],"toast-caution{top:40%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-1/packages/preview/caution.wxss:1:3765)",{path:"./waimai-mt-sub-1/packages/preview/caution.wxss"});
}