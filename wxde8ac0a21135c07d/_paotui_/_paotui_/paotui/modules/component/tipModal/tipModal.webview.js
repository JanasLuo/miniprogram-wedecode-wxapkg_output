$gwx102_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_31 || [];
function gz$gwx102_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tipModalVisible']])
Z([3,'debounce'])
Z([3,'preventD'])
Z([3,'slide-backdrop'])
Z([3,'closeButtonClicked-1000'])
Z([[7],[3,'backGroundStyle']])
Z(z[2])
Z([a,[3,'slide external-modal-style '],[[2,'?:'],[[7],[3,'tipModalVisible']],[1,'visible'],[1,'hidden']]])
Z([3,'modal-header'])
Z([3,'header-background'])
Z([3,'header-icon'])
Z([3,'https://p0.meituan.net/ingee/8be84d11ad9da7308b2bcd11290f0b5811330.png'])
Z(z[1])
Z([3,'close-button'])
Z(z[4])
Z([3,'https://p0.meituan.net/paotui/kg0jpjrrxe.png'])
Z([3,'headerTextContainer'])
Z([3,'header-title'])
Z([3,'加小费'])
Z([[7],[3,'tipPurposeNote']])
Z([3,'tip-purpose-note-container'])
Z([a,[[7],[3,'tipPurposeNote']]])
Z([3,'modal-body'])
Z([[7],[3,'showPaidTipStatus']])
Z([3,'paid-tip-status-text'])
Z([3,'已加'])
Z([3,'paid-tip-amount'])
Z([a,[[7],[3,'paidTip']],[3,'元']])
Z([a,[3,'，还可以加'],[[7],[3,'maximumTip']],z[27][2]])
Z([3,'tags-container'])
Z([[7],[3,'tipTags']])
Z([3,'id'])
Z([3,'onTagSelected'])
Z([a,[3,'tag-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedTipTagId']]],[1,'tag-selected '],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'amount']],[[7],[3,'maximumTip']]],[1,'tag-disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'text']],[1,'不加了']],[1,'tag-item-chinese'],[1,'']]])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'selectedTipTagId']]])
Z([3,'icon-for-selected-tag'])
Z([3,'https://p0.meituan.net/paotui/l6lm3452fa.png'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'text']],[3,' ']])
Z([3,'onTipInputClicked'])
Z([a,[3,'customized-amount '],[[2,'?:'],[[7],[3,'tipInputFocused']],[1,'customized-amount-highlighted'],[1,'']]])
Z([3,'其他金额'])
Z([3,'customized-amount-right-side'])
Z([3,'onTipInputBlur'])
Z([3,'onTipInputFocus'])
Z([3,'onTipInputChange'])
Z([3,'tip-input'])
Z([[7],[3,'cursorSpacing']])
Z([[7],[3,'tipInputFocused']])
Z([3,'3'])
Z([3,'number'])
Z([[7],[3,'tipText']])
Z(z[27][2])
Z([3,'tip-warning'])
Z([[2,'?:'],[[2,'>'],[[7],[3,'tipAmount']],[[7],[3,'maximumTip']]],[1,''],[1,'visibility: hidden;']])
Z([a,[3,' 最多可加'],[[2,'||'],[[7],[3,'maximumTip']],[1,200]],[3,'元小费 ']])
Z([[7],[3,'supplementaryNotes']])
Z([3,'supplementary-notes'])
Z([a,z[38][1],[[7],[3,'supplementaryNotes']],z[38][1]])
Z([3,'supplementary-notes-placeholder'])
Z(z[1])
Z([a,[3,'submit-btn '],[[2,'?:'],[[2,'!'],[[7],[3,'confirmationButtonClickable']]],[1,'disabled-submit-btn'],[1,'']]])
Z([3,'confirmationButtonClicked-1000'])
Z([a,z[38][1],[[7],[3,'confirmationButtonText']],z[38][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_31=true;
var x=['./paotui/modules/component/tipModal/tipModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_31_1()
var eXZ=_v()
_(r,eXZ)
if(_oz(z,0,e,s,gg)){eXZ.wxVkey=1
var bYZ=_mz(z,'view',['bind:tap',1,'capture-catch:touchmove',1,'class',2,'data-tap-method',3,'style',4],[],e,s,gg)
_(eXZ,bYZ)
}
var oZZ=_mz(z,'view',['catch:touchmove',6,'class',1],[],e,s,gg)
var x1Z=_n('view')
_rz(z,x1Z,'class',8,e,s,gg)
var o2Z=_n('image')
_rz(z,o2Z,'class',9,e,s,gg)
_(x1Z,o2Z)
var f3Z=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(x1Z,f3Z)
var c4Z=_mz(z,'image',['bind:tap',12,'class',1,'data-tap-method',2,'src',3],[],e,s,gg)
_(x1Z,c4Z)
var h5Z=_n('view')
_rz(z,h5Z,'class',16,e,s,gg)
var c7Z=_n('view')
_rz(z,c7Z,'class',17,e,s,gg)
var o8Z=_oz(z,18,e,s,gg)
_(c7Z,o8Z)
_(h5Z,c7Z)
var o6Z=_v()
_(h5Z,o6Z)
if(_oz(z,19,e,s,gg)){o6Z.wxVkey=1
var l9Z=_n('view')
_rz(z,l9Z,'class',20,e,s,gg)
var a0Z=_oz(z,21,e,s,gg)
_(l9Z,a0Z)
_(o6Z,l9Z)
}
o6Z.wxXCkey=1
_(x1Z,h5Z)
_(oZZ,x1Z)
var tA1=_n('view')
_rz(z,tA1,'class',22,e,s,gg)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,23,e,s,gg)){eB1.wxVkey=1
var oD1=_n('view')
_rz(z,oD1,'class',24,e,s,gg)
var xE1=_oz(z,25,e,s,gg)
_(oD1,xE1)
var oF1=_n('text')
_rz(z,oF1,'class',26,e,s,gg)
var fG1=_oz(z,27,e,s,gg)
_(oF1,fG1)
_(oD1,oF1)
var cH1=_oz(z,28,e,s,gg)
_(oD1,cH1)
_(eB1,oD1)
}
var hI1=_n('view')
_rz(z,hI1,'class',29,e,s,gg)
var oJ1=_v()
_(hI1,oJ1)
var cK1=function(lM1,oL1,aN1,gg){
var eP1=_mz(z,'view',['bind:tap',32,'class',1,'data-value',2],[],lM1,oL1,gg)
var bQ1=_v()
_(eP1,bQ1)
if(_oz(z,35,lM1,oL1,gg)){bQ1.wxVkey=1
var oR1=_mz(z,'image',['class',36,'src',1],[],lM1,oL1,gg)
_(bQ1,oR1)
}
var xS1=_oz(z,38,lM1,oL1,gg)
_(eP1,xS1)
bQ1.wxXCkey=1
bQ1.wxXCkey=3
_(aN1,eP1)
return aN1
}
oJ1.wxXCkey=4
_2z(z,30,cK1,e,s,gg,oJ1,'item','index','id')
_(tA1,hI1)
var oT1=_mz(z,'view',['bind:tap',39,'class',1],[],e,s,gg)
var fU1=_n('text')
var cV1=_oz(z,41,e,s,gg)
_(fU1,cV1)
_(oT1,fU1)
var hW1=_n('view')
_rz(z,hW1,'class',42,e,s,gg)
var oX1=_mz(z,'input',['bind:blur',43,'bind:focus',1,'bind:input',2,'class',3,'cursorSpacing',4,'focus',5,'maxlength',6,'type',7,'value',8],[],e,s,gg)
_(hW1,oX1)
var cY1=_n('text')
var oZ1=_oz(z,52,e,s,gg)
_(cY1,oZ1)
_(hW1,cY1)
_(oT1,hW1)
_(tA1,oT1)
var l11=_mz(z,'view',['class',53,'style',1],[],e,s,gg)
var a21=_oz(z,55,e,s,gg)
_(l11,a21)
_(tA1,l11)
var bC1=_v()
_(tA1,bC1)
if(_oz(z,56,e,s,gg)){bC1.wxVkey=1
var t31=_n('view')
_rz(z,t31,'class',57,e,s,gg)
var e41=_oz(z,58,e,s,gg)
_(t31,e41)
_(bC1,t31)
}
else{bC1.wxVkey=2
var b51=_n('view')
_rz(z,b51,'class',59,e,s,gg)
_(bC1,b51)
}
var o61=_mz(z,'button',['bind:tap',60,'class',1,'data-tap-method',2],[],e,s,gg)
var x71=_oz(z,63,e,s,gg)
_(o61,x71)
_(tA1,o61)
eB1.wxXCkey=1
bC1.wxXCkey=1
_(oZZ,tA1)
_(r,oZZ)
eXZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/tipModal/tipModal.wxml'] = [$gwx102_XC_31, './paotui/modules/component/tipModal/tipModal.wxml'];else __wxAppCode__['paotui/modules/component/tipModal/tipModal.wxml'] = $gwx102_XC_31( './paotui/modules/component/tipModal/tipModal.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['paotui/modules/component/tipModal/tipModal.wxss'] = setCssToHead([[2,"./paotui/ui/base.wxss"],".",[1],"slide{background:#fff;border-radius:",[0,18]," ",[0,18]," 0 0;height:auto;transform:translate3d(0,100%,0);transition:all .3s;width:100%;z-index:1220}\n.",[1],"slide,.",[1],"slide-backdrop{bottom:0;left:0;position:fixed;right:0}\n.",[1],"slide-backdrop{background:rgba(0,0,0,.6);top:0;word-break:break-all;z-index:999}\n.",[1],"visible{transform:translate3d(0,0,0)}\n.",[1],"hidden{transform:translate3d(0,100%,0)}\n.",[1],"modal-header{height:",[0,300],";position:relative;width:100%}\n.",[1],"header-background{background-image:linear-gradient(180deg,#fff8db,#fff);height:",[0,240],";left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"header-icon{height:",[0,224],";position:absolute;right:",[0,0],";top:",[0,0],";width:",[0,219],"}\n.",[1],"close-button{height:",[0,40],";position:absolute;right:",[0,30],";top:",[0,30],";width:",[0,40],"}\n.",[1],"headerTextContainer{max-width:",[0,580],";padding:",[0,48]," ",[0,0]," ",[0,0]," ",[0,30],"}\n.",[1],"header-title{color:#765018;font-family:PingFangSC-Semibold;font-size:",[0,42],";font-weight:600;letter-spacing:0;margin-bottom:",[0,12],"}\n.",[1],"tip-purpose-note-container{-webkit-line-clamp:3;-webkit-box-orient:vertical;color:#765018;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;overflow:hidden;text-overflow:ellipsis}\n.",[1],"modal-body{margin-bottom:calc(",[0,30]," + env(safe-area-inset-bottom));padding:",[0,0]," ",[0,30],";position:relative;top:",[0,-9],"}\n.",[1],"paid-tip-status-text{color:#999;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,37],";position:absolute;top:",[0,-49],"}\n.",[1],"paid-tip-amount{color:#ff8000}\n.",[1],"tags-container{flex-wrap:wrap;justify-content:space-between}\n.",[1],"tag-item,.",[1],"tags-container{align-items:center;display:flex}\n.",[1],"tag-item{background:#f5f5f6;border:",[0,2]," solid #f5f5f6;border-radius:",[0,8],";color:#333;font-size:",[0,28],";font-weight:400;height:",[0,80],";justify-content:center;letter-spacing:0;line-height:",[0,40],";margin-bottom:",[0,24],";position:relative;text-align:center;width:calc(33% - ",[0,20],")}\n.",[1],"tag-item-chinese{font-size:",[0,26],"}\n.",[1],"tag-selected{background:rgba(255,209,0,.1);border:",[0,2]," solid #ffd100;border-radius:",[0,8],";font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"tag-disabled{opacity:.5}\n.",[1],"icon-for-selected-tag{bottom:",[0,-2],";height:",[0,32],";position:absolute;right:",[0,-2],";width:",[0,32],"}\n.",[1],"customized-amount{align-items:center;background:#f5f5f6;border-radius:",[0,8],";color:#333;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:500;height:",[0,80],";justify-content:space-between;letter-spacing:",[0,.4],";padding:",[0,0]," ",[0,24],";text-align:center}\n.",[1],"customized-amount-highlighted{font-family:PingFangSC-Medium;font-weight:700}\n.",[1],"customized-amount-right-side{align-items:center;display:flex}\n.",[1],"tip-input{max-width:",[0,60],"}\n.",[1],"tipBtnActive{background:rgba(255,222,24,.2);border:",[0,1]," solid #ffde18;border-radius:",[0,6],";color:#333;font-weight:700}\n.",[1],"tip-warning{color:#ff4d2f;display:flex;font-size:",[0,24],";font-weight:400;justify-content:flex-end;line-height:",[0,34],";padding-bottom:",[0,25],";padding-top:",[0,6],";width:100%}\n.",[1],"supplementary-notes{-webkit-line-clamp:3;-webkit-box-orient:vertical;color:#999;display:-webkit-box;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";margin-bottom:",[0,30],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"supplementary-notes-placeholder{height:",[0,63],"}\n.",[1],"submit-btn{background:#ffde18;border:none;border-radius:",[0,6],";font-size:",[0,32],";font-weight:700;line-height:",[0,90],";width:100%}\n.",[1],"disabled-submit-btn{background:#ccc;color:#fff;cursor:default;pointer-events:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./paotui/modules/component/tipModal/tipModal.wxss:1:734)",{path:"./paotui/modules/component/tipModal/tipModal.wxss"});
}