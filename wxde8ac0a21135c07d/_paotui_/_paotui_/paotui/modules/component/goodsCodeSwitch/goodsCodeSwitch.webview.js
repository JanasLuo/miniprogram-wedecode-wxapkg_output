$gwx102_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_18 || [];
function gz$gwx102_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goods-code-switch'])
Z([3,'left'])
Z([3,'label-text flex'])
Z([3,'title'])
Z([a,[3,'font-size: '],[[7],[3,'titleSize']],[3,'rpx']])
Z([3,' 收货码'])
Z([3,'debounce'])
Z([3,'icon'])
Z([3,'goodsCodeInstruction-1000'])
Z([3,'https://p0.meituan.net/paotui/k2yfyex9p9o.png'])
Z([3,'handleGoodsCodeSwitcTap'])
Z([3,'right'])
Z([3,'goodsCodeSwitchChange'])
Z([a,[3,'switch '],[[2,'?:'],[[7],[3,'disableGoodsCodeSwitch']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'goodsCodeSwitchChecked']],[1,'checked'],[1,'']]])
Z([3,'des'])
Z([a,[[2,'?:'],[[7],[3,'disableGoodsCodeSwitch']],[1,'非标准手机号无法使用收货码，收件人无需向骑手提供'],[[2,'?:'],[[7],[3,'goodsCodeSwitchChecked']],[1,'骑手送达时，提供收货码，确保安全签收'],[1,'骑手送达时，无需提供收货码']]]])
Z([[7],[3,'canShowTip']])
Z([3,'goods-code-switch-tip'])
Z([3,'也可在【我的】页面，将【收货码】设为默认关闭'])
Z(z[6])
Z([3,'closeTip-1000'])
Z([3,'https://p0.meituan.net/paotui/k447rc32p1r.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_18=true;
var x=['./paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_18_1()
var oHR=_n('view')
_rz(z,oHR,'class',0,e,s,gg)
var cJR=_n('view')
_rz(z,cJR,'class',1,e,s,gg)
var hKR=_n('view')
_rz(z,hKR,'class',2,e,s,gg)
var oLR=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cMR=_oz(z,5,e,s,gg)
_(oLR,cMR)
var oNR=_mz(z,'image',['catch:tap',6,'class',1,'data-tap-method',2,'src',3],[],e,s,gg)
_(oLR,oNR)
_(hKR,oLR)
var lOR=_mz(z,'view',['catch:tap',10,'class',1],[],e,s,gg)
var aPR=_mz(z,'view',['bind:tap',12,'class',1],[],e,s,gg)
_(lOR,aPR)
_(hKR,lOR)
_(cJR,hKR)
var tQR=_n('view')
_rz(z,tQR,'class',14,e,s,gg)
var eRR=_oz(z,15,e,s,gg)
_(tQR,eRR)
_(cJR,tQR)
_(oHR,cJR)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,16,e,s,gg)){fIR.wxVkey=1
var bSR=_n('view')
_rz(z,bSR,'class',17,e,s,gg)
var oTR=_n('text')
var xUR=_oz(z,18,e,s,gg)
_(oTR,xUR)
_(bSR,oTR)
var oVR=_mz(z,'image',['catch:tap',19,'data-tap-method',1,'src',2],[],e,s,gg)
_(bSR,oVR)
_(fIR,bSR)
}
fIR.wxXCkey=1
fIR.wxXCkey=3
_(r,oHR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'] = [$gwx102_XC_18, './paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'];else __wxAppCode__['paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml'] = $gwx102_XC_18( './paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"goods-code-switch{border-radius:",[0,12],";position:relative}\n.",[1],"flex,.",[1],"goods-code-switch{align-items:center;display:flex;justify-content:space-between}\n.",[1],"label-text{color:#333;font-size:",[0,32],";line-height:",[0,45],"}\n.",[1],"goods-code-switch .",[1],"left{padding:",[0,25]," 0 ",[0,30]," ",[0,30],";width:100%}\n.",[1],"goods-code-switch .",[1],"right{margin:0 ",[0,30]," 0 0}\n.",[1],"goods-code-switch .",[1],"left .",[1],"title{align-items:center;color:#333;display:flex;font-size:",[0,28],";letter-spacing:0;line-height:",[0,40],"}\n.",[1],"left .",[1],"title .",[1],"icon{height:",[0,28],";padding:",[0,6],";width:",[0,28],"}\n.",[1],"goods-code-switch .",[1],"left .",[1],"des{color:#999;font-size:",[0,24],";line-height:",[0,33],";max-width:",[0,478],"}\n.",[1],"goods-code-switch .",[1],"goods-code-switch-tip{align-items:center;background:rgba(0,0,0,.7);border-radius:",[0,4],";bottom:",[0,-77],";display:flex;left:",[0,30],";padding:",[0,12]," 0;position:absolute;width:",[0,479],";z-index:2}\n.",[1],"goods-code-switch-tip wx-text{color:#fff;font-size:",[0,24],";letter-spacing:0;line-height:",[0,33],";padding:0 0 0 ",[0,24],"}\n.",[1],"goods-code-switch-tip wx-image{height:",[0,16],";padding:",[0,24],";width:",[0,20],"}\n.",[1],"goods-code-switch-tip::after{border:",[0,10]," solid transparent;border-bottom-color:#000;content:\x22\x22;height:0;left:",[0,26],";opacity:.7;position:absolute;top:",[0,-19],";width:0}\n.",[1],"switch{background:url(\x22//p0.meituan.net/paotui/kd05azaltr.png\x22) no-repeat 50%/cover;height:",[0,62],";width:",[0,86],"}\n.",[1],"switch.",[1],"checked{background:url(\x22//p1.meituan.net/paotui/kd05bqtbz09.png\x22) no-repeat 50%/cover}\n.",[1],"switch.",[1],"disabled{background:url(\x22//p0.meituan.net/paotui/kd05c3simsg.png\x22) no-repeat 50%/cover}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxss:1:734)",{path:"./paotui/modules/component/goodsCodeSwitch/goodsCodeSwitch.wxss"});
}