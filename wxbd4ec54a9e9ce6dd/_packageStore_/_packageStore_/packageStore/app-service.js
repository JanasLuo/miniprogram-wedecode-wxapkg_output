var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packageStore/AddAddress/AddAddress.json'] = {"navigationBarTitleText":"地址管理","usingComponents":{"u-switch":"/node-modules/uview-ui/components/u-switch/u-switch","u-picker":"/packageStore/AddAddress/components/UPicker"}};
		__wxAppCode__['packageStore/AddAddress/components/UPicker.json'] = {"component":true,"usingComponents":{"u-popup":"/node-modules/uview-ui/components/u-popup/u-popup"}};
		__wxAppCode__['packageStore/AddressList/AddressList.json'] = {"navigationBarTitleText":"地址管理","usingComponents":{}};
		__wxAppCode__['packageStore/AfterSale/AddLogistics.json'] = {"navigationBarTitleText":"填写退货物流","usingComponents":{"android-upload":"/components/AndroidUpload/AndroidUpload","u-upload":"/node-modules/uview-ui/components/u-upload/u-upload"}};
		__wxAppCode__['packageStore/Confirm/Index.json'] = {"navigationBarTitleText":"购买宝贝","usingComponents":{"u-loading":"/node-modules/uview-ui/components/u-loading/u-loading","remind-popup":"/components/RemindPopup/RemindPopup","goods-confirm-address":"/packageStore/Confirm/components/Address","goods-confirm-detail":"/packageStore/Confirm/components/Detail","discount-popup":"/packageStore/Confirm/components/DiscountPopup"}};
		__wxAppCode__['packageStore/Confirm/components/Address.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['packageStore/Confirm/components/CouponItem.json'] = {"component":true,"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"}};
		__wxAppCode__['packageStore/Confirm/components/Detail.json'] = {"component":true,"usingComponents":{"mp-html":"/node-modules/mp-html/dist/uni-app/components/mp-html/mp-html"}};
		__wxAppCode__['packageStore/Confirm/components/DiscountPopup.json'] = {"component":true,"usingComponents":{"u-popup":"/node-modules/uview-ui/components/u-popup/u-popup","v-tabs":"/components/VTabs/VTabs","coupon-item":"/packageStore/Confirm/components/CouponItem"}};
		__wxAppCode__['packageStore/Goods/Index.json'] = {"navigationBarTitleText":"详情","usingComponents":{"goods-swiper":"/packageStore/Goods/components/Swiper","goods-content":"/packageStore/Goods/components/Content","goods-select-popup":"/packageStore/Goods/components/SelectPopup"}};
		__wxAppCode__['packageStore/Goods/components/Content.json'] = {"component":true,"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon","v-tabs":"/components/VTabs/VTabs","mp-html":"/node-modules/mp-html/dist/uni-app/components/mp-html/mp-html","shop-locate":"/packageStore/Goods/components/ShopLocate"}};
		__wxAppCode__['packageStore/Goods/components/SelectPopup.json'] = {"component":true,"usingComponents":{"u-popup":"/node-modules/uview-ui/components/u-popup/u-popup"}};
		__wxAppCode__['packageStore/Goods/components/ShopLocate.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['packageStore/Goods/components/Swiper.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['packageStore/List/List.json'] = {"navigationBarTitleText":"分类","usingComponents":{}};
		__wxAppCode__['packageStore/LocateList/LocateList.json'] = {"navigationBarTitleText":"门店列表","usingComponents":{"shop-locate":"/packageStore/Goods/components/ShopLocate"}};
		__wxAppCode__['packageStore/OrderDetail/OrderDetail.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"black","usingComponents":{"navbar":"/components/Navbar/Navbar","u-count-down":"/node-modules/uview-ui/components/u-count-down/u-count-down","shop-locate":"/packageStore/Goods/components/ShopLocate","qr-code":"/packageStore/OrderDetail/components/QrCode","uni-steps":"/packageStore/OrderDetail/components/UniSteps","message-popup":"/packageStore/OrderDetail/components/MessagePopup"}};
		__wxAppCode__['packageStore/OrderDetail/components/MessagePopup.json'] = {"component":true,"usingComponents":{"u-popup":"/node-modules/uview-ui/components/u-popup/u-popup"}};
		__wxAppCode__['packageStore/OrderDetail/components/QrCode.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['packageStore/OrderDetail/components/UniSteps.json'] = {"component":true,"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"}};
		__wxAppCode__['packageStore/Refund/Refund.json'] = {"navigationBarTitleText":"申请退款","usingComponents":{"number-box":"/components/NumberBox/NumberBox","u-popup":"/node-modules/uview-ui/components/u-popup/u-popup"}};
		__wxAppCode__['packageStore/SecondPage/Shop.json'] = {"navigationBarTitleText":"商城","usingComponents":{"juss-skeleton":"/components/JussSkeleton/JussSkeleton","u-swiper":"/node-modules/uview-ui/components/u-swiper/u-swiper","u-icon":"/node-modules/uview-ui/components/u-icon/u-icon","u-loadmore":"/node-modules/uview-ui/components/u-loadmore/u-loadmore","good-item":"/packageStore/SecondPage/components/GoodItem/GoodItem"}};
		__wxAppCode__['packageStore/SecondPage/components/GoodItem/GoodItem.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['packageStore/Verify/Verify.json'] = {"navigationBarTitleText":"券码核销","backgroundColor":"#efefef","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packageStore/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/common/vendor"],{"02c0":function(l,e){function a(l){if("number"==typeof l&&(l=l.toString()),"string"!=typeof l)throw new Error("Color should be defined as hex string");var e=l.slice().replace("#","").split("");if(e.length<3||5===e.length||e.length>8)throw new Error("Invalid hex color: "+l);3!==e.length&&4!==e.length||(e=Array.prototype.concat.apply([],e.map((function(l){return[l,l]})))),6===e.length&&e.push("F","F");var a=parseInt(e.join(""),16);return{r:a>>24&255,g:a>>16&255,b:a>>8&255,a:255&a,hex:"#"+e.slice(0,6).join("")}}e.getOptions=function(l){l||(l={}),l.color||(l.color={});var e=void 0===l.margin||null===l.margin||l.margin<0?4:l.margin,u=l.width&&l.width>=21?l.width:void 0,v=l.scale||4;return{width:u,scale:u?4:v,margin:e,color:{dark:a(l.color.dark||"#000000ff"),light:a(l.color.light||"#ffffffff")},type:l.type,rendererOpts:l.rendererOpts||{}}},e.getScale=function(l,e){return e.width&&e.width>=l+2*e.margin?e.width/(l+2*e.margin):e.scale},e.getImageWidth=function(l,a){var u=e.getScale(l,a);return Math.floor((l+2*a.margin)*u)},e.qrToImageData=function(l,a,u){for(var v=a.modules.size,b=a.modules.data,t=e.getScale(v,u),r=Math.floor((v+2*u.margin)*t),n=u.margin*t,o=[u.color.light,u.color.dark],i=0;i<r;i++)for(var s=0;s<r;s++){var f=4*(i*r+s),c=u.color.light;i>=n&&s>=n&&i<r-n&&s<r-n&&(c=o[b[Math.floor((i-n)/t)*v+Math.floor((s-n)/t)]?1:0]),l[f++]=c.r,l[f++]=c.g,l[f++]=c.b,l[f]=c.a}}},"04eb":function(l,e,a){var u=a("c3bb"),v=a("52d0");function b(l){this.mode=v.BYTE,"string"==typeof l&&(l=u(l)),this.data=new Uint8Array(l)}b.getBitsLength=function(l){return 8*l},b.prototype.getLength=function(){return this.data.length},b.prototype.getBitsLength=function(){return b.getBitsLength(this.data.length)},b.prototype.write=function(l){for(var e=0,a=this.data.length;e<a;e++)l.put(this.data[e],8)},l.exports=b},"1a44":function(l,e){var a=new Uint8Array(512),u=new Uint8Array(256);(function(){for(var l=1,e=0;e<255;e++)a[e]=l,u[l]=e,256&(l<<=1)&&(l^=285);for(var v=255;v<512;v++)a[v]=a[v-255]})(),e.log=function(l){if(l<1)throw new Error("log("+l+")");return u[l]},e.exp=function(l){return a[l]},e.mul=function(l,e){return 0===l||0===e?0:a[u[l]+u[e]]}},"22bb":function(l,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default=[[[{label:"东城区",value:"110101"},{label:"西城区",value:"110102"},{label:"朝阳区",value:"110105"},{label:"丰台区",value:"110106"},{label:"石景山区",value:"110107"},{label:"海淀区",value:"110108"},{label:"门头沟区",value:"110109"},{label:"房山区",value:"110111"},{label:"通州区",value:"110112"},{label:"顺义区",value:"110113"},{label:"昌平区",value:"110114"},{label:"大兴区",value:"110115"},{label:"怀柔区",value:"110116"},{label:"平谷区",value:"110117"},{label:"密云区",value:"110118"},{label:"延庆区",value:"110119"}]],[[{label:"和平区",value:"120101"},{label:"河东区",value:"120102"},{label:"河西区",value:"120103"},{label:"南开区",value:"120104"},{label:"河北区",value:"120105"},{label:"红桥区",value:"120106"},{label:"东丽区",value:"120110"},{label:"西青区",value:"120111"},{label:"津南区",value:"120112"},{label:"北辰区",value:"120113"},{label:"武清区",value:"120114"},{label:"宝坻区",value:"120115"},{label:"滨海新区",value:"120116"},{label:"宁河区",value:"120117"},{label:"静海区",value:"120118"},{label:"蓟州区",value:"120119"}]],[[{label:"长安区",value:"130102"},{label:"桥西区",value:"130104"},{label:"新华区",value:"130105"},{label:"井陉矿区",value:"130107"},{label:"裕华区",value:"130108"},{label:"藁城区",value:"130109"},{label:"鹿泉区",value:"130110"},{label:"栾城区",value:"130111"},{label:"井陉县",value:"130121"},{label:"正定县",value:"130123"},{label:"行唐县",value:"130125"},{label:"灵寿县",value:"130126"},{label:"高邑县",value:"130127"},{label:"深泽县",value:"130128"},{label:"赞皇县",value:"130129"},{label:"无极县",value:"130130"},{label:"平山县",value:"130131"},{label:"元氏县",value:"130132"},{label:"赵县",value:"130133"},{label:"石家庄高新技术产业开发区",value:"130171"},{label:"石家庄循环化工园区",value:"130172"},{label:"辛集市",value:"130181"},{label:"晋州市",value:"130183"},{label:"新乐市",value:"130184"}],[{label:"路南区",value:"130202"},{label:"路北区",value:"130203"},{label:"古冶区",value:"130204"},{label:"开平区",value:"130205"},{label:"丰南区",value:"130207"},{label:"丰润区",value:"130208"},{label:"曹妃甸区",value:"130209"},{label:"滦县",value:"130223"},{label:"滦南县",value:"130224"},{label:"乐亭县",value:"130225"},{label:"迁西县",value:"130227"},{label:"玉田县",value:"130229"},{label:"唐山市芦台经济技术开发区",value:"130271"},{label:"唐山市汉沽管理区",value:"130272"},{label:"唐山高新技术产业开发区",value:"130273"},{label:"河北唐山海港经济开发区",value:"130274"},{label:"遵化市",value:"130281"},{label:"迁安市",value:"130283"}],[{label:"海港区",value:"130302"},{label:"山海关区",value:"130303"},{label:"北戴河区",value:"130304"},{label:"抚宁区",value:"130306"},{label:"青龙满族自治县",value:"130321"},{label:"昌黎县",value:"130322"},{label:"卢龙县",value:"130324"},{label:"秦皇岛市经济技术开发区",value:"130371"},{label:"北戴河新区",value:"130372"}],[{label:"邯山区",value:"130402"},{label:"丛台区",value:"130403"},{label:"复兴区",value:"130404"},{label:"峰峰矿区",value:"130406"},{label:"肥乡区",value:"130407"},{label:"永年区",value:"130408"},{label:"临漳县",value:"130423"},{label:"成安县",value:"130424"},{label:"大名县",value:"130425"},{label:"涉县",value:"130426"},{label:"磁县",value:"130427"},{label:"邱县",value:"130430"},{label:"鸡泽县",value:"130431"},{label:"广平县",value:"130432"},{label:"馆陶县",value:"130433"},{label:"魏县",value:"130434"},{label:"曲周县",value:"130435"},{label:"邯郸经济技术开发区",value:"130471"},{label:"邯郸冀南新区",value:"130473"},{label:"武安市",value:"130481"}],[{label:"桥东区",value:"130502"},{label:"桥西区",value:"130503"},{label:"邢台县",value:"130521"},{label:"临城县",value:"130522"},{label:"内丘县",value:"130523"},{label:"柏乡县",value:"130524"},{label:"隆尧县",value:"130525"},{label:"任县",value:"130526"},{label:"南和县",value:"130527"},{label:"宁晋县",value:"130528"},{label:"巨鹿县",value:"130529"},{label:"新河县",value:"130530"},{label:"广宗县",value:"130531"},{label:"平乡县",value:"130532"},{label:"威县",value:"130533"},{label:"清河县",value:"130534"},{label:"临西县",value:"130535"},{label:"河北邢台经济开发区",value:"130571"},{label:"南宫市",value:"130581"},{label:"沙河市",value:"130582"}],[{label:"竞秀区",value:"130602"},{label:"莲池区",value:"130606"},{label:"满城区",value:"130607"},{label:"清苑区",value:"130608"},{label:"徐水区",value:"130609"},{label:"涞水县",value:"130623"},{label:"阜平县",value:"130624"},{label:"定兴县",value:"130626"},{label:"唐县",value:"130627"},{label:"高阳县",value:"130628"},{label:"容城县",value:"130629"},{label:"涞源县",value:"130630"},{label:"望都县",value:"130631"},{label:"安新县",value:"130632"},{label:"易县",value:"130633"},{label:"曲阳县",value:"130634"},{label:"蠡县",value:"130635"},{label:"顺平县",value:"130636"},{label:"博野县",value:"130637"},{label:"雄县",value:"130638"},{label:"保定高新技术产业开发区",value:"130671"},{label:"保定白沟新城",value:"130672"},{label:"涿州市",value:"130681"},{label:"定州市",value:"130682"},{label:"安国市",value:"130683"},{label:"高碑店市",value:"130684"}],[{label:"桥东区",value:"130702"},{label:"桥西区",value:"130703"},{label:"宣化区",value:"130705"},{label:"下花园区",value:"130706"},{label:"万全区",value:"130708"},{label:"崇礼区",value:"130709"},{label:"张北县",value:"130722"},{label:"康保县",value:"130723"},{label:"沽源县",value:"130724"},{label:"尚义县",value:"130725"},{label:"蔚县",value:"130726"},{label:"阳原县",value:"130727"},{label:"怀安县",value:"130728"},{label:"怀来县",value:"130730"},{label:"涿鹿县",value:"130731"},{label:"赤城县",value:"130732"},{label:"张家口市高新技术产业开发区",value:"130771"},{label:"张家口市察北管理区",value:"130772"},{label:"张家口市塞北管理区",value:"130773"}],[{label:"双桥区",value:"130802"},{label:"双滦区",value:"130803"},{label:"鹰手营子矿区",value:"130804"},{label:"承德县",value:"130821"},{label:"兴隆县",value:"130822"},{label:"滦平县",value:"130824"},{label:"隆化县",value:"130825"},{label:"丰宁满族自治县",value:"130826"},{label:"宽城满族自治县",value:"130827"},{label:"围场满族蒙古族自治县",value:"130828"},{label:"承德高新技术产业开发区",value:"130871"},{label:"平泉市",value:"130881"}],[{label:"新华区",value:"130902"},{label:"运河区",value:"130903"},{label:"沧县",value:"130921"},{label:"青县",value:"130922"},{label:"东光县",value:"130923"},{label:"海兴县",value:"130924"},{label:"盐山县",value:"130925"},{label:"肃宁县",value:"130926"},{label:"南皮县",value:"130927"},{label:"吴桥县",value:"130928"},{label:"献县",value:"130929"},{label:"孟村回族自治县",value:"130930"},{label:"河北沧州经济开发区",value:"130971"},{label:"沧州高新技术产业开发区",value:"130972"},{label:"沧州渤海新区",value:"130973"},{label:"泊头市",value:"130981"},{label:"任丘市",value:"130982"},{label:"黄骅市",value:"130983"},{label:"河间市",value:"130984"}],[{label:"安次区",value:"131002"},{label:"广阳区",value:"131003"},{label:"固安县",value:"131022"},{label:"永清县",value:"131023"},{label:"香河县",value:"131024"},{label:"大城县",value:"131025"},{label:"文安县",value:"131026"},{label:"大厂回族自治县",value:"131028"},{label:"廊坊经济技术开发区",value:"131071"},{label:"霸州市",value:"131081"},{label:"三河市",value:"131082"}],[{label:"桃城区",value:"131102"},{label:"冀州区",value:"131103"},{label:"枣强县",value:"131121"},{label:"武邑县",value:"131122"},{label:"武强县",value:"131123"},{label:"饶阳县",value:"131124"},{label:"安平县",value:"131125"},{label:"故城县",value:"131126"},{label:"景县",value:"131127"},{label:"阜城县",value:"131128"},{label:"河北衡水经济开发区",value:"131171"},{label:"衡水滨湖新区",value:"131172"},{label:"深州市",value:"131182"}]],[[{label:"小店区",value:"140105"},{label:"迎泽区",value:"140106"},{label:"杏花岭区",value:"140107"},{label:"尖草坪区",value:"140108"},{label:"万柏林区",value:"140109"},{label:"晋源区",value:"140110"},{label:"清徐县",value:"140121"},{label:"阳曲县",value:"140122"},{label:"娄烦县",value:"140123"},{label:"山西转型综合改革示范区",value:"140171"},{label:"古交市",value:"140181"}],[{label:"城区",value:"140202"},{label:"矿区",value:"140203"},{label:"南郊区",value:"140211"},{label:"新荣区",value:"140212"},{label:"阳高县",value:"140221"},{label:"天镇县",value:"140222"},{label:"广灵县",value:"140223"},{label:"灵丘县",value:"140224"},{label:"浑源县",value:"140225"},{label:"左云县",value:"140226"},{label:"大同县",value:"140227"},{label:"山西大同经济开发区",value:"140271"}],[{label:"城区",value:"140302"},{label:"矿区",value:"140303"},{label:"郊区",value:"140311"},{label:"平定县",value:"140321"},{label:"盂县",value:"140322"},{label:"山西阳泉经济开发区",value:"140371"}],[{label:"城区",value:"140402"},{label:"郊区",value:"140411"},{label:"长治县",value:"140421"},{label:"襄垣县",value:"140423"},{label:"屯留县",value:"140424"},{label:"平顺县",value:"140425"},{label:"黎城县",value:"140426"},{label:"壶关县",value:"140427"},{label:"长子县",value:"140428"},{label:"武乡县",value:"140429"},{label:"沁县",value:"140430"},{label:"沁源县",value:"140431"},{label:"山西长治高新技术产业园区",value:"140471"},{label:"潞城市",value:"140481"}],[{label:"城区",value:"140502"},{label:"沁水县",value:"140521"},{label:"阳城县",value:"140522"},{label:"陵川县",value:"140524"},{label:"泽州县",value:"140525"},{label:"高平市",value:"140581"}],[{label:"朔城区",value:"140602"},{label:"平鲁区",value:"140603"},{label:"山阴县",value:"140621"},{label:"应县",value:"140622"},{label:"右玉县",value:"140623"},{label:"怀仁县",value:"140624"},{label:"山西朔州经济开发区",value:"140671"}],[{label:"榆次区",value:"140702"},{label:"榆社县",value:"140721"},{label:"左权县",value:"140722"},{label:"和顺县",value:"140723"},{label:"昔阳县",value:"140724"},{label:"寿阳县",value:"140725"},{label:"太谷县",value:"140726"},{label:"祁县",value:"140727"},{label:"平遥县",value:"140728"},{label:"灵石县",value:"140729"},{label:"介休市",value:"140781"}],[{label:"盐湖区",value:"140802"},{label:"临猗县",value:"140821"},{label:"万荣县",value:"140822"},{label:"闻喜县",value:"140823"},{label:"稷山县",value:"140824"},{label:"新绛县",value:"140825"},{label:"绛县",value:"140826"},{label:"垣曲县",value:"140827"},{label:"夏县",value:"140828"},{label:"平陆县",value:"140829"},{label:"芮城县",value:"140830"},{label:"永济市",value:"140881"},{label:"河津市",value:"140882"}],[{label:"忻府区",value:"140902"},{label:"定襄县",value:"140921"},{label:"五台县",value:"140922"},{label:"代县",value:"140923"},{label:"繁峙县",value:"140924"},{label:"宁武县",value:"140925"},{label:"静乐县",value:"140926"},{label:"神池县",value:"140927"},{label:"五寨县",value:"140928"},{label:"岢岚县",value:"140929"},{label:"河曲县",value:"140930"},{label:"保德县",value:"140931"},{label:"偏关县",value:"140932"},{label:"五台山风景名胜区",value:"140971"},{label:"原平市",value:"140981"}],[{label:"尧都区",value:"141002"},{label:"曲沃县",value:"141021"},{label:"翼城县",value:"141022"},{label:"襄汾县",value:"141023"},{label:"洪洞县",value:"141024"},{label:"古县",value:"141025"},{label:"安泽县",value:"141026"},{label:"浮山县",value:"141027"},{label:"吉县",value:"141028"},{label:"乡宁县",value:"141029"},{label:"大宁县",value:"141030"},{label:"隰县",value:"141031"},{label:"永和县",value:"141032"},{label:"蒲县",value:"141033"},{label:"汾西县",value:"141034"},{label:"侯马市",value:"141081"},{label:"霍州市",value:"141082"}],[{label:"离石区",value:"141102"},{label:"文水县",value:"141121"},{label:"交城县",value:"141122"},{label:"兴县",value:"141123"},{label:"临县",value:"141124"},{label:"柳林县",value:"141125"},{label:"石楼县",value:"141126"},{label:"岚县",value:"141127"},{label:"方山县",value:"141128"},{label:"中阳县",value:"141129"},{label:"交口县",value:"141130"},{label:"孝义市",value:"141181"},{label:"汾阳市",value:"141182"}]],[[{label:"新城区",value:"150102"},{label:"回民区",value:"150103"},{label:"玉泉区",value:"150104"},{label:"赛罕区",value:"150105"},{label:"土默特左旗",value:"150121"},{label:"托克托县",value:"150122"},{label:"和林格尔县",value:"150123"},{label:"清水河县",value:"150124"},{label:"武川县",value:"150125"},{label:"呼和浩特金海工业园区",value:"150171"},{label:"呼和浩特经济技术开发区",value:"150172"}],[{label:"东河区",value:"150202"},{label:"昆都仑区",value:"150203"},{label:"青山区",value:"150204"},{label:"石拐区",value:"150205"},{label:"白云鄂博矿区",value:"150206"},{label:"九原区",value:"150207"},{label:"土默特右旗",value:"150221"},{label:"固阳县",value:"150222"},{label:"达尔罕茂明安联合旗",value:"150223"},{label:"包头稀土高新技术产业开发区",value:"150271"}],[{label:"海勃湾区",value:"150302"},{label:"海南区",value:"150303"},{label:"乌达区",value:"150304"}],[{label:"红山区",value:"150402"},{label:"元宝山区",value:"150403"},{label:"松山区",value:"150404"},{label:"阿鲁科尔沁旗",value:"150421"},{label:"巴林左旗",value:"150422"},{label:"巴林右旗",value:"150423"},{label:"林西县",value:"150424"},{label:"克什克腾旗",value:"150425"},{label:"翁牛特旗",value:"150426"},{label:"喀喇沁旗",value:"150428"},{label:"宁城县",value:"150429"},{label:"敖汉旗",value:"150430"}],[{label:"科尔沁区",value:"150502"},{label:"科尔沁左翼中旗",value:"150521"},{label:"科尔沁左翼后旗",value:"150522"},{label:"开鲁县",value:"150523"},{label:"库伦旗",value:"150524"},{label:"奈曼旗",value:"150525"},{label:"扎鲁特旗",value:"150526"},{label:"通辽经济技术开发区",value:"150571"},{label:"霍林郭勒市",value:"150581"}],[{label:"东胜区",value:"150602"},{label:"康巴什区",value:"150603"},{label:"达拉特旗",value:"150621"},{label:"准格尔旗",value:"150622"},{label:"鄂托克前旗",value:"150623"},{label:"鄂托克旗",value:"150624"},{label:"杭锦旗",value:"150625"},{label:"乌审旗",value:"150626"},{label:"伊金霍洛旗",value:"150627"}],[{label:"海拉尔区",value:"150702"},{label:"扎赉诺尔区",value:"150703"},{label:"阿荣旗",value:"150721"},{label:"莫力达瓦达斡尔族自治旗",value:"150722"},{label:"鄂伦春自治旗",value:"150723"},{label:"鄂温克族自治旗",value:"150724"},{label:"陈巴尔虎旗",value:"150725"},{label:"新巴尔虎左旗",value:"150726"},{label:"新巴尔虎右旗",value:"150727"},{label:"满洲里市",value:"150781"},{label:"牙克石市",value:"150782"},{label:"扎兰屯市",value:"150783"},{label:"额尔古纳市",value:"150784"},{label:"根河市",value:"150785"}],[{label:"临河区",value:"150802"},{label:"五原县",value:"150821"},{label:"磴口县",value:"150822"},{label:"乌拉特前旗",value:"150823"},{label:"乌拉特中旗",value:"150824"},{label:"乌拉特后旗",value:"150825"},{label:"杭锦后旗",value:"150826"}],[{label:"集宁区",value:"150902"},{label:"卓资县",value:"150921"},{label:"化德县",value:"150922"},{label:"商都县",value:"150923"},{label:"兴和县",value:"150924"},{label:"凉城县",value:"150925"},{label:"察哈尔右翼前旗",value:"150926"},{label:"察哈尔右翼中旗",value:"150927"},{label:"察哈尔右翼后旗",value:"150928"},{label:"四子王旗",value:"150929"},{label:"丰镇市",value:"150981"}],[{label:"乌兰浩特市",value:"152201"},{label:"阿尔山市",value:"152202"},{label:"科尔沁右翼前旗",value:"152221"},{label:"科尔沁右翼中旗",value:"152222"},{label:"扎赉特旗",value:"152223"},{label:"突泉县",value:"152224"}],[{label:"二连浩特市",value:"152501"},{label:"锡林浩特市",value:"152502"},{label:"阿巴嘎旗",value:"152522"},{label:"苏尼特左旗",value:"152523"},{label:"苏尼特右旗",value:"152524"},{label:"东乌珠穆沁旗",value:"152525"},{label:"西乌珠穆沁旗",value:"152526"},{label:"太仆寺旗",value:"152527"},{label:"镶黄旗",value:"152528"},{label:"正镶白旗",value:"152529"},{label:"正蓝旗",value:"152530"},{label:"多伦县",value:"152531"},{label:"乌拉盖管委会",value:"152571"}],[{label:"阿拉善左旗",value:"152921"},{label:"阿拉善右旗",value:"152922"},{label:"额济纳旗",value:"152923"},{label:"内蒙古阿拉善经济开发区",value:"152971"}]],[[{label:"和平区",value:"210102"},{label:"沈河区",value:"210103"},{label:"大东区",value:"210104"},{label:"皇姑区",value:"210105"},{label:"铁西区",value:"210106"},{label:"苏家屯区",value:"210111"},{label:"浑南区",value:"210112"},{label:"沈北新区",value:"210113"},{label:"于洪区",value:"210114"},{label:"辽中区",value:"210115"},{label:"康平县",value:"210123"},{label:"法库县",value:"210124"},{label:"新民市",value:"210181"}],[{label:"中山区",value:"210202"},{label:"西岗区",value:"210203"},{label:"沙河口区",value:"210204"},{label:"甘井子区",value:"210211"},{label:"旅顺口区",value:"210212"},{label:"金州区",value:"210213"},{label:"普兰店区",value:"210214"},{label:"长海县",value:"210224"},{label:"瓦房店市",value:"210281"},{label:"庄河市",value:"210283"}],[{label:"铁东区",value:"210302"},{label:"铁西区",value:"210303"},{label:"立山区",value:"210304"},{label:"千山区",value:"210311"},{label:"台安县",value:"210321"},{label:"岫岩满族自治县",value:"210323"},{label:"海城市",value:"210381"}],[{label:"新抚区",value:"210402"},{label:"东洲区",value:"210403"},{label:"望花区",value:"210404"},{label:"顺城区",value:"210411"},{label:"抚顺县",value:"210421"},{label:"新宾满族自治县",value:"210422"},{label:"清原满族自治县",value:"210423"}],[{label:"平山区",value:"210502"},{label:"溪湖区",value:"210503"},{label:"明山区",value:"210504"},{label:"南芬区",value:"210505"},{label:"本溪满族自治县",value:"210521"},{label:"桓仁满族自治县",value:"210522"}],[{label:"元宝区",value:"210602"},{label:"振兴区",value:"210603"},{label:"振安区",value:"210604"},{label:"宽甸满族自治县",value:"210624"},{label:"东港市",value:"210681"},{label:"凤城市",value:"210682"}],[{label:"古塔区",value:"210702"},{label:"凌河区",value:"210703"},{label:"太和区",value:"210711"},{label:"黑山县",value:"210726"},{label:"义县",value:"210727"},{label:"凌海市",value:"210781"},{label:"北镇市",value:"210782"}],[{label:"站前区",value:"210802"},{label:"西市区",value:"210803"},{label:"鲅鱼圈区",value:"210804"},{label:"老边区",value:"210811"},{label:"盖州市",value:"210881"},{label:"大石桥市",value:"210882"}],[{label:"海州区",value:"210902"},{label:"新邱区",value:"210903"},{label:"太平区",value:"210904"},{label:"清河门区",value:"210905"},{label:"细河区",value:"210911"},{label:"阜新蒙古族自治县",value:"210921"},{label:"彰武县",value:"210922"}],[{label:"白塔区",value:"211002"},{label:"文圣区",value:"211003"},{label:"宏伟区",value:"211004"},{label:"弓长岭区",value:"211005"},{label:"太子河区",value:"211011"},{label:"辽阳县",value:"211021"},{label:"灯塔市",value:"211081"}],[{label:"双台子区",value:"211102"},{label:"兴隆台区",value:"211103"},{label:"大洼区",value:"211104"},{label:"盘山县",value:"211122"}],[{label:"银州区",value:"211202"},{label:"清河区",value:"211204"},{label:"铁岭县",value:"211221"},{label:"西丰县",value:"211223"},{label:"昌图县",value:"211224"},{label:"调兵山市",value:"211281"},{label:"开原市",value:"211282"}],[{label:"双塔区",value:"211302"},{label:"龙城区",value:"211303"},{label:"朝阳县",value:"211321"},{label:"建平县",value:"211322"},{label:"喀喇沁左翼蒙古族自治县",value:"211324"},{label:"北票市",value:"211381"},{label:"凌源市",value:"211382"}],[{label:"连山区",value:"211402"},{label:"龙港区",value:"211403"},{label:"南票区",value:"211404"},{label:"绥中县",value:"211421"},{label:"建昌县",value:"211422"},{label:"兴城市",value:"211481"}]],[[{label:"南关区",value:"220102"},{label:"宽城区",value:"220103"},{label:"朝阳区",value:"220104"},{label:"二道区",value:"220105"},{label:"绿园区",value:"220106"},{label:"双阳区",value:"220112"},{label:"九台区",value:"220113"},{label:"农安县",value:"220122"},{label:"长春经济技术开发区",value:"220171"},{label:"长春净月高新技术产业开发区",value:"220172"},{label:"长春高新技术产业开发区",value:"220173"},{label:"长春汽车经济技术开发区",value:"220174"},{label:"榆树市",value:"220182"},{label:"德惠市",value:"220183"}],[{label:"昌邑区",value:"220202"},{label:"龙潭区",value:"220203"},{label:"船营区",value:"220204"},{label:"丰满区",value:"220211"},{label:"永吉县",value:"220221"},{label:"吉林经济开发区",value:"220271"},{label:"吉林高新技术产业开发区",value:"220272"},{label:"吉林中国新加坡食品区",value:"220273"},{label:"蛟河市",value:"220281"},{label:"桦甸市",value:"220282"},{label:"舒兰市",value:"220283"},{label:"磐石市",value:"220284"}],[{label:"铁西区",value:"220302"},{label:"铁东区",value:"220303"},{label:"梨树县",value:"220322"},{label:"伊通满族自治县",value:"220323"},{label:"公主岭市",value:"220381"},{label:"双辽市",value:"220382"}],[{label:"龙山区",value:"220402"},{label:"西安区",value:"220403"},{label:"东丰县",value:"220421"},{label:"东辽县",value:"220422"}],[{label:"东昌区",value:"220502"},{label:"二道江区",value:"220503"},{label:"通化县",value:"220521"},{label:"辉南县",value:"220523"},{label:"柳河县",value:"220524"},{label:"梅河口市",value:"220581"},{label:"集安市",value:"220582"}],[{label:"浑江区",value:"220602"},{label:"江源区",value:"220605"},{label:"抚松县",value:"220621"},{label:"靖宇县",value:"220622"},{label:"长白朝鲜族自治县",value:"220623"},{label:"临江市",value:"220681"}],[{label:"宁江区",value:"220702"},{label:"前郭尔罗斯蒙古族自治县",value:"220721"},{label:"长岭县",value:"220722"},{label:"乾安县",value:"220723"},{label:"吉林松原经济开发区",value:"220771"},{label:"扶余市",value:"220781"}],[{label:"洮北区",value:"220802"},{label:"镇赉县",value:"220821"},{label:"通榆县",value:"220822"},{label:"吉林白城经济开发区",value:"220871"},{label:"洮南市",value:"220881"},{label:"大安市",value:"220882"}],[{label:"延吉市",value:"222401"},{label:"图们市",value:"222402"},{label:"敦化市",value:"222403"},{label:"珲春市",value:"222404"},{label:"龙井市",value:"222405"},{label:"和龙市",value:"222406"},{label:"汪清县",value:"222424"},{label:"安图县",value:"222426"}]],[[{label:"道里区",value:"230102"},{label:"南岗区",value:"230103"},{label:"道外区",value:"230104"},{label:"平房区",value:"230108"},{label:"松北区",value:"230109"},{label:"香坊区",value:"230110"},{label:"呼兰区",value:"230111"},{label:"阿城区",value:"230112"},{label:"双城区",value:"230113"},{label:"依兰县",value:"230123"},{label:"方正县",value:"230124"},{label:"宾县",value:"230125"},{label:"巴彦县",value:"230126"},{label:"木兰县",value:"230127"},{label:"通河县",value:"230128"},{label:"延寿县",value:"230129"},{label:"尚志市",value:"230183"},{label:"五常市",value:"230184"}],[{label:"龙沙区",value:"230202"},{label:"建华区",value:"230203"},{label:"铁锋区",value:"230204"},{label:"昂昂溪区",value:"230205"},{label:"富拉尔基区",value:"230206"},{label:"碾子山区",value:"230207"},{label:"梅里斯达斡尔族区",value:"230208"},{label:"龙江县",value:"230221"},{label:"依安县",value:"230223"},{label:"泰来县",value:"230224"},{label:"甘南县",value:"230225"},{label:"富裕县",value:"230227"},{label:"克山县",value:"230229"},{label:"克东县",value:"230230"},{label:"拜泉县",value:"230231"},{label:"讷河市",value:"230281"}],[{label:"鸡冠区",value:"230302"},{label:"恒山区",value:"230303"},{label:"滴道区",value:"230304"},{label:"梨树区",value:"230305"},{label:"城子河区",value:"230306"},{label:"麻山区",value:"230307"},{label:"鸡东县",value:"230321"},{label:"虎林市",value:"230381"},{label:"密山市",value:"230382"}],[{label:"向阳区",value:"230402"},{label:"工农区",value:"230403"},{label:"南山区",value:"230404"},{label:"兴安区",value:"230405"},{label:"东山区",value:"230406"},{label:"兴山区",value:"230407"},{label:"萝北县",value:"230421"},{label:"绥滨县",value:"230422"}],[{label:"尖山区",value:"230502"},{label:"岭东区",value:"230503"},{label:"四方台区",value:"230505"},{label:"宝山区",value:"230506"},{label:"集贤县",value:"230521"},{label:"友谊县",value:"230522"},{label:"宝清县",value:"230523"},{label:"饶河县",value:"230524"}],[{label:"萨尔图区",value:"230602"},{label:"龙凤区",value:"230603"},{label:"让胡路区",value:"230604"},{label:"红岗区",value:"230605"},{label:"大同区",value:"230606"},{label:"肇州县",value:"230621"},{label:"肇源县",value:"230622"},{label:"林甸县",value:"230623"},{label:"杜尔伯特蒙古族自治县",value:"230624"},{label:"大庆高新技术产业开发区",value:"230671"}],[{label:"伊春区",value:"230702"},{label:"南岔区",value:"230703"},{label:"友好区",value:"230704"},{label:"西林区",value:"230705"},{label:"翠峦区",value:"230706"},{label:"新青区",value:"230707"},{label:"美溪区",value:"230708"},{label:"金山屯区",value:"230709"},{label:"五营区",value:"230710"},{label:"乌马河区",value:"230711"},{label:"汤旺河区",value:"230712"},{label:"带岭区",value:"230713"},{label:"乌伊岭区",value:"230714"},{label:"红星区",value:"230715"},{label:"上甘岭区",value:"230716"},{label:"嘉荫县",value:"230722"},{label:"铁力市",value:"230781"}],[{label:"向阳区",value:"230803"},{label:"前进区",value:"230804"},{label:"东风区",value:"230805"},{label:"郊区",value:"230811"},{label:"桦南县",value:"230822"},{label:"桦川县",value:"230826"},{label:"汤原县",value:"230828"},{label:"同江市",value:"230881"},{label:"富锦市",value:"230882"},{label:"抚远市",value:"230883"}],[{label:"新兴区",value:"230902"},{label:"桃山区",value:"230903"},{label:"茄子河区",value:"230904"},{label:"勃利县",value:"230921"}],[{label:"东安区",value:"231002"},{label:"阳明区",value:"231003"},{label:"爱民区",value:"231004"},{label:"西安区",value:"231005"},{label:"林口县",value:"231025"},{label:"牡丹江经济技术开发区",value:"231071"},{label:"绥芬河市",value:"231081"},{label:"海林市",value:"231083"},{label:"宁安市",value:"231084"},{label:"穆棱市",value:"231085"},{label:"东宁市",value:"231086"}],[{label:"爱辉区",value:"231102"},{label:"嫩江县",value:"231121"},{label:"逊克县",value:"231123"},{label:"孙吴县",value:"231124"},{label:"北安市",value:"231181"},{label:"五大连池市",value:"231182"}],[{label:"北林区",value:"231202"},{label:"望奎县",value:"231221"},{label:"兰西县",value:"231222"},{label:"青冈县",value:"231223"},{label:"庆安县",value:"231224"},{label:"明水县",value:"231225"},{label:"绥棱县",value:"231226"},{label:"安达市",value:"231281"},{label:"肇东市",value:"231282"},{label:"海伦市",value:"231283"}],[{label:"加格达奇区",value:"232701"},{label:"松岭区",value:"232702"},{label:"新林区",value:"232703"},{label:"呼中区",value:"232704"},{label:"呼玛县",value:"232721"},{label:"塔河县",value:"232722"},{label:"漠河县",value:"232723"}]],[[{label:"黄浦区",value:"310101"},{label:"徐汇区",value:"310104"},{label:"长宁区",value:"310105"},{label:"静安区",value:"310106"},{label:"普陀区",value:"310107"},{label:"虹口区",value:"310109"},{label:"杨浦区",value:"310110"},{label:"闵行区",value:"310112"},{label:"宝山区",value:"310113"},{label:"嘉定区",value:"310114"},{label:"浦东新区",value:"310115"},{label:"金山区",value:"310116"},{label:"松江区",value:"310117"},{label:"青浦区",value:"310118"},{label:"奉贤区",value:"310120"},{label:"崇明区",value:"310151"}]],[[{label:"玄武区",value:"320102"},{label:"秦淮区",value:"320104"},{label:"建邺区",value:"320105"},{label:"鼓楼区",value:"320106"},{label:"浦口区",value:"320111"},{label:"栖霞区",value:"320113"},{label:"雨花台区",value:"320114"},{label:"江宁区",value:"320115"},{label:"六合区",value:"320116"},{label:"溧水区",value:"320117"},{label:"高淳区",value:"320118"}],[{label:"锡山区",value:"320205"},{label:"惠山区",value:"320206"},{label:"滨湖区",value:"320211"},{label:"梁溪区",value:"320213"},{label:"新吴区",value:"320214"},{label:"江阴市",value:"320281"},{label:"宜兴市",value:"320282"}],[{label:"鼓楼区",value:"320302"},{label:"云龙区",value:"320303"},{label:"贾汪区",value:"320305"},{label:"泉山区",value:"320311"},{label:"铜山区",value:"320312"},{label:"丰县",value:"320321"},{label:"沛县",value:"320322"},{label:"睢宁县",value:"320324"},{label:"徐州经济技术开发区",value:"320371"},{label:"新沂市",value:"320381"},{label:"邳州市",value:"320382"}],[{label:"天宁区",value:"320402"},{label:"钟楼区",value:"320404"},{label:"新北区",value:"320411"},{label:"武进区",value:"320412"},{label:"金坛区",value:"320413"},{label:"溧阳市",value:"320481"}],[{label:"虎丘区",value:"320505"},{label:"吴中区",value:"320506"},{label:"相城区",value:"320507"},{label:"姑苏区",value:"320508"},{label:"吴江区",value:"320509"},{label:"苏州工业园区",value:"320571"},{label:"常熟市",value:"320581"},{label:"张家港市",value:"320582"},{label:"昆山市",value:"320583"},{label:"太仓市",value:"320585"}],[{label:"崇川区",value:"320602"},{label:"港闸区",value:"320611"},{label:"通州区",value:"320612"},{label:"海安县",value:"320621"},{label:"如东县",value:"320623"},{label:"南通经济技术开发区",value:"320671"},{label:"启东市",value:"320681"},{label:"如皋市",value:"320682"},{label:"海门市",value:"320684"}],[{label:"连云区",value:"320703"},{label:"海州区",value:"320706"},{label:"赣榆区",value:"320707"},{label:"东海县",value:"320722"},{label:"灌云县",value:"320723"},{label:"灌南县",value:"320724"},{label:"连云港经济技术开发区",value:"320771"},{label:"连云港高新技术产业开发区",value:"320772"}],[{label:"淮安区",value:"320803"},{label:"淮阴区",value:"320804"},{label:"清江浦区",value:"320812"},{label:"洪泽区",value:"320813"},{label:"涟水县",value:"320826"},{label:"盱眙县",value:"320830"},{label:"金湖县",value:"320831"},{label:"淮安经济技术开发区",value:"320871"}],[{label:"亭湖区",value:"320902"},{label:"盐都区",value:"320903"},{label:"大丰区",value:"320904"},{label:"响水县",value:"320921"},{label:"滨海县",value:"320922"},{label:"阜宁县",value:"320923"},{label:"射阳县",value:"320924"},{label:"建湖县",value:"320925"},{label:"盐城经济技术开发区",value:"320971"},{label:"东台市",value:"320981"}],[{label:"广陵区",value:"321002"},{label:"邗江区",value:"321003"},{label:"江都区",value:"321012"},{label:"宝应县",value:"321023"},{label:"扬州经济技术开发区",value:"321071"},{label:"仪征市",value:"321081"},{label:"高邮市",value:"321084"}],[{label:"京口区",value:"321102"},{label:"润州区",value:"321111"},{label:"丹徒区",value:"321112"},{label:"镇江新区",value:"321171"},{label:"丹阳市",value:"321181"},{label:"扬中市",value:"321182"},{label:"句容市",value:"321183"}],[{label:"海陵区",value:"321202"},{label:"高港区",value:"321203"},{label:"姜堰区",value:"321204"},{label:"泰州医药高新技术产业开发区",value:"321271"},{label:"兴化市",value:"321281"},{label:"靖江市",value:"321282"},{label:"泰兴市",value:"321283"}],[{label:"宿城区",value:"321302"},{label:"宿豫区",value:"321311"},{label:"沭阳县",value:"321322"},{label:"泗阳县",value:"321323"},{label:"泗洪县",value:"321324"},{label:"宿迁经济技术开发区",value:"321371"}]],[[{label:"上城区",value:"330102"},{label:"下城区",value:"330103"},{label:"江干区",value:"330104"},{label:"拱墅区",value:"330105"},{label:"西湖区",value:"330106"},{label:"滨江区",value:"330108"},{label:"萧山区",value:"330109"},{label:"余杭区",value:"330110"},{label:"富阳区",value:"330111"},{label:"临安区",value:"330112"},{label:"桐庐县",value:"330122"},{label:"淳安县",value:"330127"},{label:"建德市",value:"330182"}],[{label:"海曙区",value:"330203"},{label:"江北区",value:"330205"},{label:"北仑区",value:"330206"},{label:"镇海区",value:"330211"},{label:"鄞州区",value:"330212"},{label:"奉化区",value:"330213"},{label:"象山县",value:"330225"},{label:"宁海县",value:"330226"},{label:"余姚市",value:"330281"},{label:"慈溪市",value:"330282"}],[{label:"鹿城区",value:"330302"},{label:"龙湾区",value:"330303"},{label:"瓯海区",value:"330304"},{label:"洞头区",value:"330305"},{label:"永嘉县",value:"330324"},{label:"平阳县",value:"330326"},{label:"苍南县",value:"330327"},{label:"文成县",value:"330328"},{label:"泰顺县",value:"330329"},{label:"温州经济技术开发区",value:"330371"},{label:"瑞安市",value:"330381"},{label:"乐清市",value:"330382"}],[{label:"南湖区",value:"330402"},{label:"秀洲区",value:"330411"},{label:"嘉善县",value:"330421"},{label:"海盐县",value:"330424"},{label:"海宁市",value:"330481"},{label:"平湖市",value:"330482"},{label:"桐乡市",value:"330483"}],[{label:"吴兴区",value:"330502"},{label:"南浔区",value:"330503"},{label:"德清县",value:"330521"},{label:"长兴县",value:"330522"},{label:"安吉县",value:"330523"}],[{label:"越城区",value:"330602"},{label:"柯桥区",value:"330603"},{label:"上虞区",value:"330604"},{label:"新昌县",value:"330624"},{label:"诸暨市",value:"330681"},{label:"嵊州市",value:"330683"}],[{label:"婺城区",value:"330702"},{label:"金东区",value:"330703"},{label:"武义县",value:"330723"},{label:"浦江县",value:"330726"},{label:"磐安县",value:"330727"},{label:"兰溪市",value:"330781"},{label:"义乌市",value:"330782"},{label:"东阳市",value:"330783"},{label:"永康市",value:"330784"}],[{label:"柯城区",value:"330802"},{label:"衢江区",value:"330803"},{label:"常山县",value:"330822"},{label:"开化县",value:"330824"},{label:"龙游县",value:"330825"},{label:"江山市",value:"330881"}],[{label:"定海区",value:"330902"},{label:"普陀区",value:"330903"},{label:"岱山县",value:"330921"},{label:"嵊泗县",value:"330922"}],[{label:"椒江区",value:"331002"},{label:"黄岩区",value:"331003"},{label:"路桥区",value:"331004"},{label:"三门县",value:"331022"},{label:"天台县",value:"331023"},{label:"仙居县",value:"331024"},{label:"温岭市",value:"331081"},{label:"临海市",value:"331082"},{label:"玉环市",value:"331083"}],[{label:"莲都区",value:"331102"},{label:"青田县",value:"331121"},{label:"缙云县",value:"331122"},{label:"遂昌县",value:"331123"},{label:"松阳县",value:"331124"},{label:"云和县",value:"331125"},{label:"庆元县",value:"331126"},{label:"景宁畲族自治县",value:"331127"},{label:"龙泉市",value:"331181"}]],[[{label:"瑶海区",value:"340102"},{label:"庐阳区",value:"340103"},{label:"蜀山区",value:"340104"},{label:"包河区",value:"340111"},{label:"长丰县",value:"340121"},{label:"肥东县",value:"340122"},{label:"肥西县",value:"340123"},{label:"庐江县",value:"340124"},{label:"合肥高新技术产业开发区",value:"340171"},{label:"合肥经济技术开发区",value:"340172"},{label:"合肥新站高新技术产业开发区",value:"340173"},{label:"巢湖市",value:"340181"}],[{label:"镜湖区",value:"340202"},{label:"弋江区",value:"340203"},{label:"鸠江区",value:"340207"},{label:"三山区",value:"340208"},{label:"芜湖县",value:"340221"},{label:"繁昌县",value:"340222"},{label:"南陵县",value:"340223"},{label:"无为县",value:"340225"},{label:"芜湖经济技术开发区",value:"340271"},{label:"安徽芜湖长江大桥经济开发区",value:"340272"}],[{label:"龙子湖区",value:"340302"},{label:"蚌山区",value:"340303"},{label:"禹会区",value:"340304"},{label:"淮上区",value:"340311"},{label:"怀远县",value:"340321"},{label:"五河县",value:"340322"},{label:"固镇县",value:"340323"},{label:"蚌埠市高新技术开发区",value:"340371"},{label:"蚌埠市经济开发区",value:"340372"}],[{label:"大通区",value:"340402"},{label:"田家庵区",value:"340403"},{label:"谢家集区",value:"340404"},{label:"八公山区",value:"340405"},{label:"潘集区",value:"340406"},{label:"凤台县",value:"340421"},{label:"寿县",value:"340422"}],[{label:"花山区",value:"340503"},{label:"雨山区",value:"340504"},{label:"博望区",value:"340506"},{label:"当涂县",value:"340521"},{label:"含山县",value:"340522"},{label:"和县",value:"340523"}],[{label:"杜集区",value:"340602"},{label:"相山区",value:"340603"},{label:"烈山区",value:"340604"},{label:"濉溪县",value:"340621"}],[{label:"铜官区",value:"340705"},{label:"义安区",value:"340706"},{label:"郊区",value:"340711"},{label:"枞阳县",value:"340722"}],[{label:"迎江区",value:"340802"},{label:"大观区",value:"340803"},{label:"宜秀区",value:"340811"},{label:"怀宁县",value:"340822"},{label:"潜山县",value:"340824"},{label:"太湖县",value:"340825"},{label:"宿松县",value:"340826"},{label:"望江县",value:"340827"},{label:"岳西县",value:"340828"},{label:"安徽安庆经济开发区",value:"340871"},{label:"桐城市",value:"340881"}],[{label:"屯溪区",value:"341002"},{label:"黄山区",value:"341003"},{label:"徽州区",value:"341004"},{label:"歙县",value:"341021"},{label:"休宁县",value:"341022"},{label:"黟县",value:"341023"},{label:"祁门县",value:"341024"}],[{label:"琅琊区",value:"341102"},{label:"南谯区",value:"341103"},{label:"来安县",value:"341122"},{label:"全椒县",value:"341124"},{label:"定远县",value:"341125"},{label:"凤阳县",value:"341126"},{label:"苏滁现代产业园",value:"341171"},{label:"滁州经济技术开发区",value:"341172"},{label:"天长市",value:"341181"},{label:"明光市",value:"341182"}],[{label:"颍州区",value:"341202"},{label:"颍东区",value:"341203"},{label:"颍泉区",value:"341204"},{label:"临泉县",value:"341221"},{label:"太和县",value:"341222"},{label:"阜南县",value:"341225"},{label:"颍上县",value:"341226"},{label:"阜阳合肥现代产业园区",value:"341271"},{label:"阜阳经济技术开发区",value:"341272"},{label:"界首市",value:"341282"}],[{label:"埇桥区",value:"341302"},{label:"砀山县",value:"341321"},{label:"萧县",value:"341322"},{label:"灵璧县",value:"341323"},{label:"泗县",value:"341324"},{label:"宿州马鞍山现代产业园区",value:"341371"},{label:"宿州经济技术开发区",value:"341372"}],[{label:"金安区",value:"341502"},{label:"裕安区",value:"341503"},{label:"叶集区",value:"341504"},{label:"霍邱县",value:"341522"},{label:"舒城县",value:"341523"},{label:"金寨县",value:"341524"},{label:"霍山县",value:"341525"}],[{label:"谯城区",value:"341602"},{label:"涡阳县",value:"341621"},{label:"蒙城县",value:"341622"},{label:"利辛县",value:"341623"}],[{label:"贵池区",value:"341702"},{label:"东至县",value:"341721"},{label:"石台县",value:"341722"},{label:"青阳县",value:"341723"}],[{label:"宣州区",value:"341802"},{label:"郎溪县",value:"341821"},{label:"广德县",value:"341822"},{label:"泾县",value:"341823"},{label:"绩溪县",value:"341824"},{label:"旌德县",value:"341825"},{label:"宣城市经济开发区",value:"341871"},{label:"宁国市",value:"341881"}]],[[{label:"鼓楼区",value:"350102"},{label:"台江区",value:"350103"},{label:"仓山区",value:"350104"},{label:"马尾区",value:"350105"},{label:"晋安区",value:"350111"},{label:"闽侯县",value:"350121"},{label:"连江县",value:"350122"},{label:"罗源县",value:"350123"},{label:"闽清县",value:"350124"},{label:"永泰县",value:"350125"},{label:"平潭县",value:"350128"},{label:"福清市",value:"350181"},{label:"长乐市",value:"350182"}],[{label:"思明区",value:"350203"},{label:"海沧区",value:"350205"},{label:"湖里区",value:"350206"},{label:"集美区",value:"350211"},{label:"同安区",value:"350212"},{label:"翔安区",value:"350213"}],[{label:"城厢区",value:"350302"},{label:"涵江区",value:"350303"},{label:"荔城区",value:"350304"},{label:"秀屿区",value:"350305"},{label:"仙游县",value:"350322"}],[{label:"梅列区",value:"350402"},{label:"三元区",value:"350403"},{label:"明溪县",value:"350421"},{label:"清流县",value:"350423"},{label:"宁化县",value:"350424"},{label:"大田县",value:"350425"},{label:"尤溪县",value:"350426"},{label:"沙县",value:"350427"},{label:"将乐县",value:"350428"},{label:"泰宁县",value:"350429"},{label:"建宁县",value:"350430"},{label:"永安市",value:"350481"}],[{label:"鲤城区",value:"350502"},{label:"丰泽区",value:"350503"},{label:"洛江区",value:"350504"},{label:"泉港区",value:"350505"},{label:"惠安县",value:"350521"},{label:"安溪县",value:"350524"},{label:"永春县",value:"350525"},{label:"德化县",value:"350526"},{label:"金门县",value:"350527"},{label:"石狮市",value:"350581"},{label:"晋江市",value:"350582"},{label:"南安市",value:"350583"}],[{label:"芗城区",value:"350602"},{label:"龙文区",value:"350603"},{label:"云霄县",value:"350622"},{label:"漳浦县",value:"350623"},{label:"诏安县",value:"350624"},{label:"长泰县",value:"350625"},{label:"东山县",value:"350626"},{label:"南靖县",value:"350627"},{label:"平和县",value:"350628"},{label:"华安县",value:"350629"},{label:"龙海市",value:"350681"}],[{label:"延平区",value:"350702"},{label:"建阳区",value:"350703"},{label:"顺昌县",value:"350721"},{label:"浦城县",value:"350722"},{label:"光泽县",value:"350723"},{label:"松溪县",value:"350724"},{label:"政和县",value:"350725"},{label:"邵武市",value:"350781"},{label:"武夷山市",value:"350782"},{label:"建瓯市",value:"350783"}],[{label:"新罗区",value:"350802"},{label:"永定区",value:"350803"},{label:"长汀县",value:"350821"},{label:"上杭县",value:"350823"},{label:"武平县",value:"350824"},{label:"连城县",value:"350825"},{label:"漳平市",value:"350881"}],[{label:"蕉城区",value:"350902"},{label:"霞浦县",value:"350921"},{label:"古田县",value:"350922"},{label:"屏南县",value:"350923"},{label:"寿宁县",value:"350924"},{label:"周宁县",value:"350925"},{label:"柘荣县",value:"350926"},{label:"福安市",value:"350981"},{label:"福鼎市",value:"350982"}]],[[{label:"东湖区",value:"360102"},{label:"西湖区",value:"360103"},{label:"青云谱区",value:"360104"},{label:"湾里区",value:"360105"},{label:"青山湖区",value:"360111"},{label:"新建区",value:"360112"},{label:"南昌县",value:"360121"},{label:"安义县",value:"360123"},{label:"进贤县",value:"360124"}],[{label:"昌江区",value:"360202"},{label:"珠山区",value:"360203"},{label:"浮梁县",value:"360222"},{label:"乐平市",value:"360281"}],[{label:"安源区",value:"360302"},{label:"湘东区",value:"360313"},{label:"莲花县",value:"360321"},{label:"上栗县",value:"360322"},{label:"芦溪县",value:"360323"}],[{label:"濂溪区",value:"360402"},{label:"浔阳区",value:"360403"},{label:"柴桑区",value:"360404"},{label:"武宁县",value:"360423"},{label:"修水县",value:"360424"},{label:"永修县",value:"360425"},{label:"德安县",value:"360426"},{label:"都昌县",value:"360428"},{label:"湖口县",value:"360429"},{label:"彭泽县",value:"360430"},{label:"瑞昌市",value:"360481"},{label:"共青城市",value:"360482"},{label:"庐山市",value:"360483"}],[{label:"渝水区",value:"360502"},{label:"分宜县",value:"360521"}],[{label:"月湖区",value:"360602"},{label:"余江县",value:"360622"},{label:"贵溪市",value:"360681"}],[{label:"章贡区",value:"360702"},{label:"南康区",value:"360703"},{label:"赣县区",value:"360704"},{label:"信丰县",value:"360722"},{label:"大余县",value:"360723"},{label:"上犹县",value:"360724"},{label:"崇义县",value:"360725"},{label:"安远县",value:"360726"},{label:"龙南县",value:"360727"},{label:"定南县",value:"360728"},{label:"全南县",value:"360729"},{label:"宁都县",value:"360730"},{label:"于都县",value:"360731"},{label:"兴国县",value:"360732"},{label:"会昌县",value:"360733"},{label:"寻乌县",value:"360734"},{label:"石城县",value:"360735"},{label:"瑞金市",value:"360781"}],[{label:"吉州区",value:"360802"},{label:"青原区",value:"360803"},{label:"吉安县",value:"360821"},{label:"吉水县",value:"360822"},{label:"峡江县",value:"360823"},{label:"新干县",value:"360824"},{label:"永丰县",value:"360825"},{label:"泰和县",value:"360826"},{label:"遂川县",value:"360827"},{label:"万安县",value:"360828"},{label:"安福县",value:"360829"},{label:"永新县",value:"360830"},{label:"井冈山市",value:"360881"}],[{label:"袁州区",value:"360902"},{label:"奉新县",value:"360921"},{label:"万载县",value:"360922"},{label:"上高县",value:"360923"},{label:"宜丰县",value:"360924"},{label:"靖安县",value:"360925"},{label:"铜鼓县",value:"360926"},{label:"丰城市",value:"360981"},{label:"樟树市",value:"360982"},{label:"高安市",value:"360983"}],[{label:"临川区",value:"361002"},{label:"东乡区",value:"361003"},{label:"南城县",value:"361021"},{label:"黎川县",value:"361022"},{label:"南丰县",value:"361023"},{label:"崇仁县",value:"361024"},{label:"乐安县",value:"361025"},{label:"宜黄县",value:"361026"},{label:"金溪县",value:"361027"},{label:"资溪县",value:"361028"},{label:"广昌县",value:"361030"}],[{label:"信州区",value:"361102"},{label:"广丰区",value:"361103"},{label:"上饶县",value:"361121"},{label:"玉山县",value:"361123"},{label:"铅山县",value:"361124"},{label:"横峰县",value:"361125"},{label:"弋阳县",value:"361126"},{label:"余干县",value:"361127"},{label:"鄱阳县",value:"361128"},{label:"万年县",value:"361129"},{label:"婺源县",value:"361130"},{label:"德兴市",value:"361181"}]],[[{label:"历下区",value:"370102"},{label:"市中区",value:"370103"},{label:"槐荫区",value:"370104"},{label:"天桥区",value:"370105"},{label:"历城区",value:"370112"},{label:"长清区",value:"370113"},{label:"章丘区",value:"370114"},{label:"平阴县",value:"370124"},{label:"济阳县",value:"370125"},{label:"商河县",value:"370126"},{label:"济南高新技术产业开发区",value:"370171"}],[{label:"市南区",value:"370202"},{label:"市北区",value:"370203"},{label:"黄岛区",value:"370211"},{label:"崂山区",value:"370212"},{label:"李沧区",value:"370213"},{label:"城阳区",value:"370214"},{label:"即墨区",value:"370215"},{label:"青岛高新技术产业开发区",value:"370271"},{label:"胶州市",value:"370281"},{label:"平度市",value:"370283"},{label:"莱西市",value:"370285"}],[{label:"淄川区",value:"370302"},{label:"张店区",value:"370303"},{label:"博山区",value:"370304"},{label:"临淄区",value:"370305"},{label:"周村区",value:"370306"},{label:"桓台县",value:"370321"},{label:"高青县",value:"370322"},{label:"沂源县",value:"370323"}],[{label:"市中区",value:"370402"},{label:"薛城区",value:"370403"},{label:"峄城区",value:"370404"},{label:"台儿庄区",value:"370405"},{label:"山亭区",value:"370406"},{label:"滕州市",value:"370481"}],[{label:"东营区",value:"370502"},{label:"河口区",value:"370503"},{label:"垦利区",value:"370505"},{label:"利津县",value:"370522"},{label:"广饶县",value:"370523"},{label:"东营经济技术开发区",value:"370571"},{label:"东营港经济开发区",value:"370572"}],[{label:"芝罘区",value:"370602"},{label:"福山区",value:"370611"},{label:"牟平区",value:"370612"},{label:"莱山区",value:"370613"},{label:"长岛县",value:"370634"},{label:"烟台高新技术产业开发区",value:"370671"},{label:"烟台经济技术开发区",value:"370672"},{label:"龙口市",value:"370681"},{label:"莱阳市",value:"370682"},{label:"莱州市",value:"370683"},{label:"蓬莱市",value:"370684"},{label:"招远市",value:"370685"},{label:"栖霞市",value:"370686"},{label:"海阳市",value:"370687"}],[{label:"潍城区",value:"370702"},{label:"寒亭区",value:"370703"},{label:"坊子区",value:"370704"},{label:"奎文区",value:"370705"},{label:"临朐县",value:"370724"},{label:"昌乐县",value:"370725"},{label:"潍坊滨海经济技术开发区",value:"370772"},{label:"青州市",value:"370781"},{label:"诸城市",value:"370782"},{label:"寿光市",value:"370783"},{label:"安丘市",value:"370784"},{label:"高密市",value:"370785"},{label:"昌邑市",value:"370786"}],[{label:"任城区",value:"370811"},{label:"兖州区",value:"370812"},{label:"微山县",value:"370826"},{label:"鱼台县",value:"370827"},{label:"金乡县",value:"370828"},{label:"嘉祥县",value:"370829"},{label:"汶上县",value:"370830"},{label:"泗水县",value:"370831"},{label:"梁山县",value:"370832"},{label:"济宁高新技术产业开发区",value:"370871"},{label:"曲阜市",value:"370881"},{label:"邹城市",value:"370883"}],[{label:"泰山区",value:"370902"},{label:"岱岳区",value:"370911"},{label:"宁阳县",value:"370921"},{label:"东平县",value:"370923"},{label:"新泰市",value:"370982"},{label:"肥城市",value:"370983"}],[{label:"环翠区",value:"371002"},{label:"文登区",value:"371003"},{label:"威海火炬高技术产业开发区",value:"371071"},{label:"威海经济技术开发区",value:"371072"},{label:"威海临港经济技术开发区",value:"371073"},{label:"荣成市",value:"371082"},{label:"乳山市",value:"371083"}],[{label:"东港区",value:"371102"},{label:"岚山区",value:"371103"},{label:"五莲县",value:"371121"},{label:"莒县",value:"371122"},{label:"日照经济技术开发区",value:"371171"},{label:"日照国际海洋城",value:"371172"}],[{label:"莱城区",value:"371202"},{label:"钢城区",value:"371203"}],[{label:"兰山区",value:"371302"},{label:"罗庄区",value:"371311"},{label:"河东区",value:"371312"},{label:"沂南县",value:"371321"},{label:"郯城县",value:"371322"},{label:"沂水县",value:"371323"},{label:"兰陵县",value:"371324"},{label:"费县",value:"371325"},{label:"平邑县",value:"371326"},{label:"莒南县",value:"371327"},{label:"蒙阴县",value:"371328"},{label:"临沭县",value:"371329"},{label:"临沂高新技术产业开发区",value:"371371"},{label:"临沂经济技术开发区",value:"371372"},{label:"临沂临港经济开发区",value:"371373"}],[{label:"德城区",value:"371402"},{label:"陵城区",value:"371403"},{label:"宁津县",value:"371422"},{label:"庆云县",value:"371423"},{label:"临邑县",value:"371424"},{label:"齐河县",value:"371425"},{label:"平原县",value:"371426"},{label:"夏津县",value:"371427"},{label:"武城县",value:"371428"},{label:"德州经济技术开发区",value:"371471"},{label:"德州运河经济开发区",value:"371472"},{label:"乐陵市",value:"371481"},{label:"禹城市",value:"371482"}],[{label:"东昌府区",value:"371502"},{label:"阳谷县",value:"371521"},{label:"莘县",value:"371522"},{label:"茌平县",value:"371523"},{label:"东阿县",value:"371524"},{label:"冠县",value:"371525"},{label:"高唐县",value:"371526"},{label:"临清市",value:"371581"}],[{label:"滨城区",value:"371602"},{label:"沾化区",value:"371603"},{label:"惠民县",value:"371621"},{label:"阳信县",value:"371622"},{label:"无棣县",value:"371623"},{label:"博兴县",value:"371625"},{label:"邹平县",value:"371626"}],[{label:"牡丹区",value:"371702"},{label:"定陶区",value:"371703"},{label:"曹县",value:"371721"},{label:"单县",value:"371722"},{label:"成武县",value:"371723"},{label:"巨野县",value:"371724"},{label:"郓城县",value:"371725"},{label:"鄄城县",value:"371726"},{label:"东明县",value:"371728"},{label:"菏泽经济技术开发区",value:"371771"},{label:"菏泽高新技术开发区",value:"371772"}]],[[{label:"中原区",value:"410102"},{label:"二七区",value:"410103"},{label:"管城回族区",value:"410104"},{label:"金水区",value:"410105"},{label:"上街区",value:"410106"},{label:"惠济区",value:"410108"},{label:"中牟县",value:"410122"},{label:"郑州经济技术开发区",value:"410171"},{label:"郑州高新技术产业开发区",value:"410172"},{label:"郑州航空港经济综合实验区",value:"410173"},{label:"巩义市",value:"410181"},{label:"荥阳市",value:"410182"},{label:"新密市",value:"410183"},{label:"新郑市",value:"410184"},{label:"登封市",value:"410185"}],[{label:"龙亭区",value:"410202"},{label:"顺河回族区",value:"410203"},{label:"鼓楼区",value:"410204"},{label:"禹王台区",value:"410205"},{label:"祥符区",value:"410212"},{label:"杞县",value:"410221"},{label:"通许县",value:"410222"},{label:"尉氏县",value:"410223"},{label:"兰考县",value:"410225"}],[{label:"老城区",value:"410302"},{label:"西工区",value:"410303"},{label:"瀍河回族区",value:"410304"},{label:"涧西区",value:"410305"},{label:"吉利区",value:"410306"},{label:"洛龙区",value:"410311"},{label:"孟津县",value:"410322"},{label:"新安县",value:"410323"},{label:"栾川县",value:"410324"},{label:"嵩县",value:"410325"},{label:"汝阳县",value:"410326"},{label:"宜阳县",value:"410327"},{label:"洛宁县",value:"410328"},{label:"伊川县",value:"410329"},{label:"洛阳高新技术产业开发区",value:"410371"},{label:"偃师市",value:"410381"}],[{label:"新华区",value:"410402"},{label:"卫东区",value:"410403"},{label:"石龙区",value:"410404"},{label:"湛河区",value:"410411"},{label:"宝丰县",value:"410421"},{label:"叶县",value:"410422"},{label:"鲁山县",value:"410423"},{label:"郏县",value:"410425"},{label:"平顶山高新技术产业开发区",value:"410471"},{label:"平顶山市新城区",value:"410472"},{label:"舞钢市",value:"410481"},{label:"汝州市",value:"410482"}],[{label:"文峰区",value:"410502"},{label:"北关区",value:"410503"},{label:"殷都区",value:"410505"},{label:"龙安区",value:"410506"},{label:"安阳县",value:"410522"},{label:"汤阴县",value:"410523"},{label:"滑县",value:"410526"},{label:"内黄县",value:"410527"},{label:"安阳高新技术产业开发区",value:"410571"},{label:"林州市",value:"410581"}],[{label:"鹤山区",value:"410602"},{label:"山城区",value:"410603"},{label:"淇滨区",value:"410611"},{label:"浚县",value:"410621"},{label:"淇县",value:"410622"},{label:"鹤壁经济技术开发区",value:"410671"}],[{label:"红旗区",value:"410702"},{label:"卫滨区",value:"410703"},{label:"凤泉区",value:"410704"},{label:"牧野区",value:"410711"},{label:"新乡县",value:"410721"},{label:"获嘉县",value:"410724"},{label:"原阳县",value:"410725"},{label:"延津县",value:"410726"},{label:"封丘县",value:"410727"},{label:"长垣县",value:"410728"},{label:"新乡高新技术产业开发区",value:"410771"},{label:"新乡经济技术开发区",value:"410772"},{label:"新乡市平原城乡一体化示范区",value:"410773"},{label:"卫辉市",value:"410781"},{label:"辉县市",value:"410782"}],[{label:"解放区",value:"410802"},{label:"中站区",value:"410803"},{label:"马村区",value:"410804"},{label:"山阳区",value:"410811"},{label:"修武县",value:"410821"},{label:"博爱县",value:"410822"},{label:"武陟县",value:"410823"},{label:"温县",value:"410825"},{label:"焦作城乡一体化示范区",value:"410871"},{label:"沁阳市",value:"410882"},{label:"孟州市",value:"410883"}],[{label:"华龙区",value:"410902"},{label:"清丰县",value:"410922"},{label:"南乐县",value:"410923"},{label:"范县",value:"410926"},{label:"台前县",value:"410927"},{label:"濮阳县",value:"410928"},{label:"河南濮阳工业园区",value:"410971"},{label:"濮阳经济技术开发区",value:"410972"}],[{label:"魏都区",value:"411002"},{label:"建安区",value:"411003"},{label:"鄢陵县",value:"411024"},{label:"襄城县",value:"411025"},{label:"许昌经济技术开发区",value:"411071"},{label:"禹州市",value:"411081"},{label:"长葛市",value:"411082"}],[{label:"源汇区",value:"411102"},{label:"郾城区",value:"411103"},{label:"召陵区",value:"411104"},{label:"舞阳县",value:"411121"},{label:"临颍县",value:"411122"},{label:"漯河经济技术开发区",value:"411171"}],[{label:"湖滨区",value:"411202"},{label:"陕州区",value:"411203"},{label:"渑池县",value:"411221"},{label:"卢氏县",value:"411224"},{label:"河南三门峡经济开发区",value:"411271"},{label:"义马市",value:"411281"},{label:"灵宝市",value:"411282"}],[{label:"宛城区",value:"411302"},{label:"卧龙区",value:"411303"},{label:"南召县",value:"411321"},{label:"方城县",value:"411322"},{label:"西峡县",value:"411323"},{label:"镇平县",value:"411324"},{label:"内乡县",value:"411325"},{label:"淅川县",value:"411326"},{label:"社旗县",value:"411327"},{label:"唐河县",value:"411328"},{label:"新野县",value:"411329"},{label:"桐柏县",value:"411330"},{label:"南阳高新技术产业开发区",value:"411371"},{label:"南阳市城乡一体化示范区",value:"411372"},{label:"邓州市",value:"411381"}],[{label:"梁园区",value:"411402"},{label:"睢阳区",value:"411403"},{label:"民权县",value:"411421"},{label:"睢县",value:"411422"},{label:"宁陵县",value:"411423"},{label:"柘城县",value:"411424"},{label:"虞城县",value:"411425"},{label:"夏邑县",value:"411426"},{label:"豫东综合物流产业聚集区",value:"411471"},{label:"河南商丘经济开发区",value:"411472"},{label:"永城市",value:"411481"}],[{label:"浉河区",value:"411502"},{label:"平桥区",value:"411503"},{label:"罗山县",value:"411521"},{label:"光山县",value:"411522"},{label:"新县",value:"411523"},{label:"商城县",value:"411524"},{label:"固始县",value:"411525"},{label:"潢川县",value:"411526"},{label:"淮滨县",value:"411527"},{label:"息县",value:"411528"},{label:"信阳高新技术产业开发区",value:"411571"}],[{label:"川汇区",value:"411602"},{label:"扶沟县",value:"411621"},{label:"西华县",value:"411622"},{label:"商水县",value:"411623"},{label:"沈丘县",value:"411624"},{label:"郸城县",value:"411625"},{label:"淮阳县",value:"411626"},{label:"太康县",value:"411627"},{label:"鹿邑县",value:"411628"},{label:"河南周口经济开发区",value:"411671"},{label:"项城市",value:"411681"}],[{label:"驿城区",value:"411702"},{label:"西平县",value:"411721"},{label:"上蔡县",value:"411722"},{label:"平舆县",value:"411723"},{label:"正阳县",value:"411724"},{label:"确山县",value:"411725"},{label:"泌阳县",value:"411726"},{label:"汝南县",value:"411727"},{label:"遂平县",value:"411728"},{label:"新蔡县",value:"411729"},{label:"河南驻马店经济开发区",value:"411771"}],[{label:"济源市",value:"419001"}]],[[{label:"江岸区",value:"420102"},{label:"江汉区",value:"420103"},{label:"硚口区",value:"420104"},{label:"汉阳区",value:"420105"},{label:"武昌区",value:"420106"},{label:"青山区",value:"420107"},{label:"洪山区",value:"420111"},{label:"东西湖区",value:"420112"},{label:"汉南区",value:"420113"},{label:"蔡甸区",value:"420114"},{label:"江夏区",value:"420115"},{label:"黄陂区",value:"420116"},{label:"新洲区",value:"420117"}],[{label:"黄石港区",value:"420202"},{label:"西塞山区",value:"420203"},{label:"下陆区",value:"420204"},{label:"铁山区",value:"420205"},{label:"阳新县",value:"420222"},{label:"大冶市",value:"420281"}],[{label:"茅箭区",value:"420302"},{label:"张湾区",value:"420303"},{label:"郧阳区",value:"420304"},{label:"郧西县",value:"420322"},{label:"竹山县",value:"420323"},{label:"竹溪县",value:"420324"},{label:"房县",value:"420325"},{label:"丹江口市",value:"420381"}],[{label:"西陵区",value:"420502"},{label:"伍家岗区",value:"420503"},{label:"点军区",value:"420504"},{label:"猇亭区",value:"420505"},{label:"夷陵区",value:"420506"},{label:"远安县",value:"420525"},{label:"兴山县",value:"420526"},{label:"秭归县",value:"420527"},{label:"长阳土家族自治县",value:"420528"},{label:"五峰土家族自治县",value:"420529"},{label:"宜都市",value:"420581"},{label:"当阳市",value:"420582"},{label:"枝江市",value:"420583"}],[{label:"襄城区",value:"420602"},{label:"樊城区",value:"420606"},{label:"襄州区",value:"420607"},{label:"南漳县",value:"420624"},{label:"谷城县",value:"420625"},{label:"保康县",value:"420626"},{label:"老河口市",value:"420682"},{label:"枣阳市",value:"420683"},{label:"宜城市",value:"420684"}],[{label:"梁子湖区",value:"420702"},{label:"华容区",value:"420703"},{label:"鄂城区",value:"420704"}],[{label:"东宝区",value:"420802"},{label:"掇刀区",value:"420804"},{label:"京山县",value:"420821"},{label:"沙洋县",value:"420822"},{label:"钟祥市",value:"420881"}],[{label:"孝南区",value:"420902"},{label:"孝昌县",value:"420921"},{label:"大悟县",value:"420922"},{label:"云梦县",value:"420923"},{label:"应城市",value:"420981"},{label:"安陆市",value:"420982"},{label:"汉川市",value:"420984"}],[{label:"沙市区",value:"421002"},{label:"荆州区",value:"421003"},{label:"公安县",value:"421022"},{label:"监利县",value:"421023"},{label:"江陵县",value:"421024"},{label:"荆州经济技术开发区",value:"421071"},{label:"石首市",value:"421081"},{label:"洪湖市",value:"421083"},{label:"松滋市",value:"421087"}],[{label:"黄州区",value:"421102"},{label:"团风县",value:"421121"},{label:"红安县",value:"421122"},{label:"罗田县",value:"421123"},{label:"英山县",value:"421124"},{label:"浠水县",value:"421125"},{label:"蕲春县",value:"421126"},{label:"黄梅县",value:"421127"},{label:"龙感湖管理区",value:"421171"},{label:"麻城市",value:"421181"},{label:"武穴市",value:"421182"}],[{label:"咸安区",value:"421202"},{label:"嘉鱼县",value:"421221"},{label:"通城县",value:"421222"},{label:"崇阳县",value:"421223"},{label:"通山县",value:"421224"},{label:"赤壁市",value:"421281"}],[{label:"曾都区",value:"421303"},{label:"随县",value:"421321"},{label:"广水市",value:"421381"}],[{label:"恩施市",value:"422801"},{label:"利川市",value:"422802"},{label:"建始县",value:"422822"},{label:"巴东县",value:"422823"},{label:"宣恩县",value:"422825"},{label:"咸丰县",value:"422826"},{label:"来凤县",value:"422827"},{label:"鹤峰县",value:"422828"}],[{label:"仙桃市",value:"429004"},{label:"潜江市",value:"429005"},{label:"天门市",value:"429006"},{label:"神农架林区",value:"429021"}]],[[{label:"芙蓉区",value:"430102"},{label:"天心区",value:"430103"},{label:"岳麓区",value:"430104"},{label:"开福区",value:"430105"},{label:"雨花区",value:"430111"},{label:"望城区",value:"430112"},{label:"长沙县",value:"430121"},{label:"浏阳市",value:"430181"},{label:"宁乡市",value:"430182"}],[{label:"荷塘区",value:"430202"},{label:"芦淞区",value:"430203"},{label:"石峰区",value:"430204"},{label:"天元区",value:"430211"},{label:"株洲县",value:"430221"},{label:"攸县",value:"430223"},{label:"茶陵县",value:"430224"},{label:"炎陵县",value:"430225"},{label:"云龙示范区",value:"430271"},{label:"醴陵市",value:"430281"}],[{label:"雨湖区",value:"430302"},{label:"岳塘区",value:"430304"},{label:"湘潭县",value:"430321"},{label:"湖南湘潭高新技术产业园区",value:"430371"},{label:"湘潭昭山示范区",value:"430372"},{label:"湘潭九华示范区",value:"430373"},{label:"湘乡市",value:"430381"},{label:"韶山市",value:"430382"}],[{label:"珠晖区",value:"430405"},{label:"雁峰区",value:"430406"},{label:"石鼓区",value:"430407"},{label:"蒸湘区",value:"430408"},{label:"南岳区",value:"430412"},{label:"衡阳县",value:"430421"},{label:"衡南县",value:"430422"},{label:"衡山县",value:"430423"},{label:"衡东县",value:"430424"},{label:"祁东县",value:"430426"},{label:"衡阳综合保税区",value:"430471"},{label:"湖南衡阳高新技术产业园区",value:"430472"},{label:"湖南衡阳松木经济开发区",value:"430473"},{label:"耒阳市",value:"430481"},{label:"常宁市",value:"430482"}],[{label:"双清区",value:"430502"},{label:"大祥区",value:"430503"},{label:"北塔区",value:"430511"},{label:"邵东县",value:"430521"},{label:"新邵县",value:"430522"},{label:"邵阳县",value:"430523"},{label:"隆回县",value:"430524"},{label:"洞口县",value:"430525"},{label:"绥宁县",value:"430527"},{label:"新宁县",value:"430528"},{label:"城步苗族自治县",value:"430529"},{label:"武冈市",value:"430581"}],[{label:"岳阳楼区",value:"430602"},{label:"云溪区",value:"430603"},{label:"君山区",value:"430611"},{label:"岳阳县",value:"430621"},{label:"华容县",value:"430623"},{label:"湘阴县",value:"430624"},{label:"平江县",value:"430626"},{label:"岳阳市屈原管理区",value:"430671"},{label:"汨罗市",value:"430681"},{label:"临湘市",value:"430682"}],[{label:"武陵区",value:"430702"},{label:"鼎城区",value:"430703"},{label:"安乡县",value:"430721"},{label:"汉寿县",value:"430722"},{label:"澧县",value:"430723"},{label:"临澧县",value:"430724"},{label:"桃源县",value:"430725"},{label:"石门县",value:"430726"},{label:"常德市西洞庭管理区",value:"430771"},{label:"津市市",value:"430781"}],[{label:"永定区",value:"430802"},{label:"武陵源区",value:"430811"},{label:"慈利县",value:"430821"},{label:"桑植县",value:"430822"}],[{label:"资阳区",value:"430902"},{label:"赫山区",value:"430903"},{label:"南县",value:"430921"},{label:"桃江县",value:"430922"},{label:"安化县",value:"430923"},{label:"益阳市大通湖管理区",value:"430971"},{label:"湖南益阳高新技术产业园区",value:"430972"},{label:"沅江市",value:"430981"}],[{label:"北湖区",value:"431002"},{label:"苏仙区",value:"431003"},{label:"桂阳县",value:"431021"},{label:"宜章县",value:"431022"},{label:"永兴县",value:"431023"},{label:"嘉禾县",value:"431024"},{label:"临武县",value:"431025"},{label:"汝城县",value:"431026"},{label:"桂东县",value:"431027"},{label:"安仁县",value:"431028"},{label:"资兴市",value:"431081"}],[{label:"零陵区",value:"431102"},{label:"冷水滩区",value:"431103"},{label:"祁阳县",value:"431121"},{label:"东安县",value:"431122"},{label:"双牌县",value:"431123"},{label:"道县",value:"431124"},{label:"江永县",value:"431125"},{label:"宁远县",value:"431126"},{label:"蓝山县",value:"431127"},{label:"新田县",value:"431128"},{label:"江华瑶族自治县",value:"431129"},{label:"永州经济技术开发区",value:"431171"},{label:"永州市金洞管理区",value:"431172"},{label:"永州市回龙圩管理区",value:"431173"}],[{label:"鹤城区",value:"431202"},{label:"中方县",value:"431221"},{label:"沅陵县",value:"431222"},{label:"辰溪县",value:"431223"},{label:"溆浦县",value:"431224"},{label:"会同县",value:"431225"},{label:"麻阳苗族自治县",value:"431226"},{label:"新晃侗族自治县",value:"431227"},{label:"芷江侗族自治县",value:"431228"},{label:"靖州苗族侗族自治县",value:"431229"},{label:"通道侗族自治县",value:"431230"},{label:"怀化市洪江管理区",value:"431271"},{label:"洪江市",value:"431281"}],[{label:"娄星区",value:"431302"},{label:"双峰县",value:"431321"},{label:"新化县",value:"431322"},{label:"冷水江市",value:"431381"},{label:"涟源市",value:"431382"}],[{label:"吉首市",value:"433101"},{label:"泸溪县",value:"433122"},{label:"凤凰县",value:"433123"},{label:"花垣县",value:"433124"},{label:"保靖县",value:"433125"},{label:"古丈县",value:"433126"},{label:"永顺县",value:"433127"},{label:"龙山县",value:"433130"},{label:"湖南吉首经济开发区",value:"433172"},{label:"湖南永顺经济开发区",value:"433173"}]],[[{label:"荔湾区",value:"440103"},{label:"越秀区",value:"440104"},{label:"海珠区",value:"440105"},{label:"天河区",value:"440106"},{label:"白云区",value:"440111"},{label:"黄埔区",value:"440112"},{label:"番禺区",value:"440113"},{label:"花都区",value:"440114"},{label:"南沙区",value:"440115"},{label:"从化区",value:"440117"},{label:"增城区",value:"440118"}],[{label:"武江区",value:"440203"},{label:"浈江区",value:"440204"},{label:"曲江区",value:"440205"},{label:"始兴县",value:"440222"},{label:"仁化县",value:"440224"},{label:"翁源县",value:"440229"},{label:"乳源瑶族自治县",value:"440232"},{label:"新丰县",value:"440233"},{label:"乐昌市",value:"440281"},{label:"南雄市",value:"440282"}],[{label:"罗湖区",value:"440303"},{label:"福田区",value:"440304"},{label:"南山区",value:"440305"},{label:"宝安区",value:"440306"},{label:"龙岗区",value:"440307"},{label:"盐田区",value:"440308"},{label:"龙华区",value:"440309"},{label:"坪山区",value:"440310"}],[{label:"香洲区",value:"440402"},{label:"斗门区",value:"440403"},{label:"金湾区",value:"440404"}],[{label:"龙湖区",value:"440507"},{label:"金平区",value:"440511"},{label:"濠江区",value:"440512"},{label:"潮阳区",value:"440513"},{label:"潮南区",value:"440514"},{label:"澄海区",value:"440515"},{label:"南澳县",value:"440523"}],[{label:"禅城区",value:"440604"},{label:"南海区",value:"440605"},{label:"顺德区",value:"440606"},{label:"三水区",value:"440607"},{label:"高明区",value:"440608"}],[{label:"蓬江区",value:"440703"},{label:"江海区",value:"440704"},{label:"新会区",value:"440705"},{label:"台山市",value:"440781"},{label:"开平市",value:"440783"},{label:"鹤山市",value:"440784"},{label:"恩平市",value:"440785"}],[{label:"赤坎区",value:"440802"},{label:"霞山区",value:"440803"},{label:"坡头区",value:"440804"},{label:"麻章区",value:"440811"},{label:"遂溪县",value:"440823"},{label:"徐闻县",value:"440825"},{label:"廉江市",value:"440881"},{label:"雷州市",value:"440882"},{label:"吴川市",value:"440883"}],[{label:"茂南区",value:"440902"},{label:"电白区",value:"440904"},{label:"高州市",value:"440981"},{label:"化州市",value:"440982"},{label:"信宜市",value:"440983"}],[{label:"端州区",value:"441202"},{label:"鼎湖区",value:"441203"},{label:"高要区",value:"441204"},{label:"广宁县",value:"441223"},{label:"怀集县",value:"441224"},{label:"封开县",value:"441225"},{label:"德庆县",value:"441226"},{label:"四会市",value:"441284"}],[{label:"惠城区",value:"441302"},{label:"惠阳区",value:"441303"},{label:"博罗县",value:"441322"},{label:"惠东县",value:"441323"},{label:"龙门县",value:"441324"}],[{label:"梅江区",value:"441402"},{label:"梅县区",value:"441403"},{label:"大埔县",value:"441422"},{label:"丰顺县",value:"441423"},{label:"五华县",value:"441424"},{label:"平远县",value:"441426"},{label:"蕉岭县",value:"441427"},{label:"兴宁市",value:"441481"}],[{label:"城区",value:"441502"},{label:"海丰县",value:"441521"},{label:"陆河县",value:"441523"},{label:"陆丰市",value:"441581"}],[{label:"源城区",value:"441602"},{label:"紫金县",value:"441621"},{label:"龙川县",value:"441622"},{label:"连平县",value:"441623"},{label:"和平县",value:"441624"},{label:"东源县",value:"441625"}],[{label:"江城区",value:"441702"},{label:"阳东区",value:"441704"},{label:"阳西县",value:"441721"},{label:"阳春市",value:"441781"}],[{label:"清城区",value:"441802"},{label:"清新区",value:"441803"},{label:"佛冈县",value:"441821"},{label:"阳山县",value:"441823"},{label:"连山壮族瑶族自治县",value:"441825"},{label:"连南瑶族自治县",value:"441826"},{label:"英德市",value:"441881"},{label:"连州市",value:"441882"}],[{label:"东莞市",value:"441900"}],[{label:"中山市",value:"442000"}],[{label:"湘桥区",value:"445102"},{label:"潮安区",value:"445103"},{label:"饶平县",value:"445122"}],[{label:"榕城区",value:"445202"},{label:"揭东区",value:"445203"},{label:"揭西县",value:"445222"},{label:"惠来县",value:"445224"},{label:"普宁市",value:"445281"}],[{label:"云城区",value:"445302"},{label:"云安区",value:"445303"},{label:"新兴县",value:"445321"},{label:"郁南县",value:"445322"},{label:"罗定市",value:"445381"}]],[[{label:"兴宁区",value:"450102"},{label:"青秀区",value:"450103"},{label:"江南区",value:"450105"},{label:"西乡塘区",value:"450107"},{label:"良庆区",value:"450108"},{label:"邕宁区",value:"450109"},{label:"武鸣区",value:"450110"},{label:"隆安县",value:"450123"},{label:"马山县",value:"450124"},{label:"上林县",value:"450125"},{label:"宾阳县",value:"450126"},{label:"横县",value:"450127"}],[{label:"城中区",value:"450202"},{label:"鱼峰区",value:"450203"},{label:"柳南区",value:"450204"},{label:"柳北区",value:"450205"},{label:"柳江区",value:"450206"},{label:"柳城县",value:"450222"},{label:"鹿寨县",value:"450223"},{label:"融安县",value:"450224"},{label:"融水苗族自治县",value:"450225"},{label:"三江侗族自治县",value:"450226"}],[{label:"秀峰区",value:"450302"},{label:"叠彩区",value:"450303"},{label:"象山区",value:"450304"},{label:"七星区",value:"450305"},{label:"雁山区",value:"450311"},{label:"临桂区",value:"450312"},{label:"阳朔县",value:"450321"},{label:"灵川县",value:"450323"},{label:"全州县",value:"450324"},{label:"兴安县",value:"450325"},{label:"永福县",value:"450326"},{label:"灌阳县",value:"450327"},{label:"龙胜各族自治县",value:"450328"},{label:"资源县",value:"450329"},{label:"平乐县",value:"450330"},{label:"荔浦县",value:"450331"},{label:"恭城瑶族自治县",value:"450332"}],[{label:"万秀区",value:"450403"},{label:"长洲区",value:"450405"},{label:"龙圩区",value:"450406"},{label:"苍梧县",value:"450421"},{label:"藤县",value:"450422"},{label:"蒙山县",value:"450423"},{label:"岑溪市",value:"450481"}],[{label:"海城区",value:"450502"},{label:"银海区",value:"450503"},{label:"铁山港区",value:"450512"},{label:"合浦县",value:"450521"}],[{label:"港口区",value:"450602"},{label:"防城区",value:"450603"},{label:"上思县",value:"450621"},{label:"东兴市",value:"450681"}],[{label:"钦南区",value:"450702"},{label:"钦北区",value:"450703"},{label:"灵山县",value:"450721"},{label:"浦北县",value:"450722"}],[{label:"港北区",value:"450802"},{label:"港南区",value:"450803"},{label:"覃塘区",value:"450804"},{label:"平南县",value:"450821"},{label:"桂平市",value:"450881"}],[{label:"玉州区",value:"450902"},{label:"福绵区",value:"450903"},{label:"容县",value:"450921"},{label:"陆川县",value:"450922"},{label:"博白县",value:"450923"},{label:"兴业县",value:"450924"},{label:"北流市",value:"450981"}],[{label:"右江区",value:"451002"},{label:"田阳县",value:"451021"},{label:"田东县",value:"451022"},{label:"平果县",value:"451023"},{label:"德保县",value:"451024"},{label:"那坡县",value:"451026"},{label:"凌云县",value:"451027"},{label:"乐业县",value:"451028"},{label:"田林县",value:"451029"},{label:"西林县",value:"451030"},{label:"隆林各族自治县",value:"451031"},{label:"靖西市",value:"451081"}],[{label:"八步区",value:"451102"},{label:"平桂区",value:"451103"},{label:"昭平县",value:"451121"},{label:"钟山县",value:"451122"},{label:"富川瑶族自治县",value:"451123"}],[{label:"金城江区",value:"451202"},{label:"宜州区",value:"451203"},{label:"南丹县",value:"451221"},{label:"天峨县",value:"451222"},{label:"凤山县",value:"451223"},{label:"东兰县",value:"451224"},{label:"罗城仫佬族自治县",value:"451225"},{label:"环江毛南族自治县",value:"451226"},{label:"巴马瑶族自治县",value:"451227"},{label:"都安瑶族自治县",value:"451228"},{label:"大化瑶族自治县",value:"451229"}],[{label:"兴宾区",value:"451302"},{label:"忻城县",value:"451321"},{label:"象州县",value:"451322"},{label:"武宣县",value:"451323"},{label:"金秀瑶族自治县",value:"451324"},{label:"合山市",value:"451381"}],[{label:"江州区",value:"451402"},{label:"扶绥县",value:"451421"},{label:"宁明县",value:"451422"},{label:"龙州县",value:"451423"},{label:"大新县",value:"451424"},{label:"天等县",value:"451425"},{label:"凭祥市",value:"451481"}]],[[{label:"秀英区",value:"460105"},{label:"龙华区",value:"460106"},{label:"琼山区",value:"460107"},{label:"美兰区",value:"460108"}],[{label:"海棠区",value:"460202"},{label:"吉阳区",value:"460203"},{label:"天涯区",value:"460204"},{label:"崖州区",value:"460205"}],[{label:"西沙群岛",value:"460321"},{label:"南沙群岛",value:"460322"},{label:"中沙群岛的岛礁及其海域",value:"460323"}],[{label:"儋州市",value:"460400"}],[{label:"五指山市",value:"469001"},{label:"琼海市",value:"469002"},{label:"文昌市",value:"469005"},{label:"万宁市",value:"469006"},{label:"东方市",value:"469007"},{label:"定安县",value:"469021"},{label:"屯昌县",value:"469022"},{label:"澄迈县",value:"469023"},{label:"临高县",value:"469024"},{label:"白沙黎族自治县",value:"469025"},{label:"昌江黎族自治县",value:"469026"},{label:"乐东黎族自治县",value:"469027"},{label:"陵水黎族自治县",value:"469028"},{label:"保亭黎族苗族自治县",value:"469029"},{label:"琼中黎族苗族自治县",value:"469030"}]],[[{label:"万州区",value:"500101"},{label:"涪陵区",value:"500102"},{label:"渝中区",value:"500103"},{label:"大渡口区",value:"500104"},{label:"江北区",value:"500105"},{label:"沙坪坝区",value:"500106"},{label:"九龙坡区",value:"500107"},{label:"南岸区",value:"500108"},{label:"北碚区",value:"500109"},{label:"綦江区",value:"500110"},{label:"大足区",value:"500111"},{label:"渝北区",value:"500112"},{label:"巴南区",value:"500113"},{label:"黔江区",value:"500114"},{label:"长寿区",value:"500115"},{label:"江津区",value:"500116"},{label:"合川区",value:"500117"},{label:"永川区",value:"500118"},{label:"南川区",value:"500119"},{label:"璧山区",value:"500120"},{label:"铜梁区",value:"500151"},{label:"潼南区",value:"500152"},{label:"荣昌区",value:"500153"},{label:"开州区",value:"500154"},{label:"梁平区",value:"500155"},{label:"武隆区",value:"500156"}],[{label:"城口县",value:"500229"},{label:"丰都县",value:"500230"},{label:"垫江县",value:"500231"},{label:"忠县",value:"500233"},{label:"云阳县",value:"500235"},{label:"奉节县",value:"500236"},{label:"巫山县",value:"500237"},{label:"巫溪县",value:"500238"},{label:"石柱土家族自治县",value:"500240"},{label:"秀山土家族苗族自治县",value:"500241"},{label:"酉阳土家族苗族自治县",value:"500242"},{label:"彭水苗族土家族自治县",value:"500243"}]],[[{label:"锦江区",value:"510104"},{label:"青羊区",value:"510105"},{label:"金牛区",value:"510106"},{label:"武侯区",value:"510107"},{label:"成华区",value:"510108"},{label:"龙泉驿区",value:"510112"},{label:"青白江区",value:"510113"},{label:"新都区",value:"510114"},{label:"温江区",value:"510115"},{label:"双流区",value:"510116"},{label:"郫都区",value:"510117"},{label:"金堂县",value:"510121"},{label:"大邑县",value:"510129"},{label:"蒲江县",value:"510131"},{label:"新津县",value:"510132"},{label:"都江堰市",value:"510181"},{label:"彭州市",value:"510182"},{label:"邛崃市",value:"510183"},{label:"崇州市",value:"510184"},{label:"简阳市",value:"510185"}],[{label:"自流井区",value:"510302"},{label:"贡井区",value:"510303"},{label:"大安区",value:"510304"},{label:"沿滩区",value:"510311"},{label:"荣县",value:"510321"},{label:"富顺县",value:"510322"}],[{label:"东区",value:"510402"},{label:"西区",value:"510403"},{label:"仁和区",value:"510411"},{label:"米易县",value:"510421"},{label:"盐边县",value:"510422"}],[{label:"江阳区",value:"510502"},{label:"纳溪区",value:"510503"},{label:"龙马潭区",value:"510504"},{label:"泸县",value:"510521"},{label:"合江县",value:"510522"},{label:"叙永县",value:"510524"},{label:"古蔺县",value:"510525"}],[{label:"旌阳区",value:"510603"},{label:"罗江区",value:"510604"},{label:"中江县",value:"510623"},{label:"广汉市",value:"510681"},{label:"什邡市",value:"510682"},{label:"绵竹市",value:"510683"}],[{label:"涪城区",value:"510703"},{label:"游仙区",value:"510704"},{label:"安州区",value:"510705"},{label:"三台县",value:"510722"},{label:"盐亭县",value:"510723"},{label:"梓潼县",value:"510725"},{label:"北川羌族自治县",value:"510726"},{label:"平武县",value:"510727"},{label:"江油市",value:"510781"}],[{label:"利州区",value:"510802"},{label:"昭化区",value:"510811"},{label:"朝天区",value:"510812"},{label:"旺苍县",value:"510821"},{label:"青川县",value:"510822"},{label:"剑阁县",value:"510823"},{label:"苍溪县",value:"510824"}],[{label:"船山区",value:"510903"},{label:"安居区",value:"510904"},{label:"蓬溪县",value:"510921"},{label:"射洪县",value:"510922"},{label:"大英县",value:"510923"}],[{label:"市中区",value:"511002"},{label:"东兴区",value:"511011"},{label:"威远县",value:"511024"},{label:"资中县",value:"511025"},{label:"内江经济开发区",value:"511071"},{label:"隆昌市",value:"511083"}],[{label:"市中区",value:"511102"},{label:"沙湾区",value:"511111"},{label:"五通桥区",value:"511112"},{label:"金口河区",value:"511113"},{label:"犍为县",value:"511123"},{label:"井研县",value:"511124"},{label:"夹江县",value:"511126"},{label:"沐川县",value:"511129"},{label:"峨边彝族自治县",value:"511132"},{label:"马边彝族自治县",value:"511133"},{label:"峨眉山市",value:"511181"}],[{label:"顺庆区",value:"511302"},{label:"高坪区",value:"511303"},{label:"嘉陵区",value:"511304"},{label:"南部县",value:"511321"},{label:"营山县",value:"511322"},{label:"蓬安县",value:"511323"},{label:"仪陇县",value:"511324"},{label:"西充县",value:"511325"},{label:"阆中市",value:"511381"}],[{label:"东坡区",value:"511402"},{label:"彭山区",value:"511403"},{label:"仁寿县",value:"511421"},{label:"洪雅县",value:"511423"},{label:"丹棱县",value:"511424"},{label:"青神县",value:"511425"}],[{label:"翠屏区",value:"511502"},{label:"南溪区",value:"511503"},{label:"宜宾县",value:"511521"},{label:"江安县",value:"511523"},{label:"长宁县",value:"511524"},{label:"高县",value:"511525"},{label:"珙县",value:"511526"},{label:"筠连县",value:"511527"},{label:"兴文县",value:"511528"},{label:"屏山县",value:"511529"}],[{label:"广安区",value:"511602"},{label:"前锋区",value:"511603"},{label:"岳池县",value:"511621"},{label:"武胜县",value:"511622"},{label:"邻水县",value:"511623"},{label:"华蓥市",value:"511681"}],[{label:"通川区",value:"511702"},{label:"达川区",value:"511703"},{label:"宣汉县",value:"511722"},{label:"开江县",value:"511723"},{label:"大竹县",value:"511724"},{label:"渠县",value:"511725"},{label:"达州经济开发区",value:"511771"},{label:"万源市",value:"511781"}],[{label:"雨城区",value:"511802"},{label:"名山区",value:"511803"},{label:"荥经县",value:"511822"},{label:"汉源县",value:"511823"},{label:"石棉县",value:"511824"},{label:"天全县",value:"511825"},{label:"芦山县",value:"511826"},{label:"宝兴县",value:"511827"}],[{label:"巴州区",value:"511902"},{label:"恩阳区",value:"511903"},{label:"通江县",value:"511921"},{label:"南江县",value:"511922"},{label:"平昌县",value:"511923"},{label:"巴中经济开发区",value:"511971"}],[{label:"雁江区",value:"512002"},{label:"安岳县",value:"512021"},{label:"乐至县",value:"512022"}],[{label:"马尔康市",value:"513201"},{label:"汶川县",value:"513221"},{label:"理县",value:"513222"},{label:"茂县",value:"513223"},{label:"松潘县",value:"513224"},{label:"九寨沟县",value:"513225"},{label:"金川县",value:"513226"},{label:"小金县",value:"513227"},{label:"黑水县",value:"513228"},{label:"壤塘县",value:"513230"},{label:"阿坝县",value:"513231"},{label:"若尔盖县",value:"513232"},{label:"红原县",value:"513233"}],[{label:"康定市",value:"513301"},{label:"泸定县",value:"513322"},{label:"丹巴县",value:"513323"},{label:"九龙县",value:"513324"},{label:"雅江县",value:"513325"},{label:"道孚县",value:"513326"},{label:"炉霍县",value:"513327"},{label:"甘孜县",value:"513328"},{label:"新龙县",value:"513329"},{label:"德格县",value:"513330"},{label:"白玉县",value:"513331"},{label:"石渠县",value:"513332"},{label:"色达县",value:"513333"},{label:"理塘县",value:"513334"},{label:"巴塘县",value:"513335"},{label:"乡城县",value:"513336"},{label:"稻城县",value:"513337"},{label:"得荣县",value:"513338"}],[{label:"西昌市",value:"513401"},{label:"木里藏族自治县",value:"513422"},{label:"盐源县",value:"513423"},{label:"德昌县",value:"513424"},{label:"会理县",value:"513425"},{label:"会东县",value:"513426"},{label:"宁南县",value:"513427"},{label:"普格县",value:"513428"},{label:"布拖县",value:"513429"},{label:"金阳县",value:"513430"},{label:"昭觉县",value:"513431"},{label:"喜德县",value:"513432"},{label:"冕宁县",value:"513433"},{label:"越西县",value:"513434"},{label:"甘洛县",value:"513435"},{label:"美姑县",value:"513436"},{label:"雷波县",value:"513437"}]],[[{label:"南明区",value:"520102"},{label:"云岩区",value:"520103"},{label:"花溪区",value:"520111"},{label:"乌当区",value:"520112"},{label:"白云区",value:"520113"},{label:"观山湖区",value:"520115"},{label:"开阳县",value:"520121"},{label:"息烽县",value:"520122"},{label:"修文县",value:"520123"},{label:"清镇市",value:"520181"}],[{label:"钟山区",value:"520201"},{label:"六枝特区",value:"520203"},{label:"水城县",value:"520221"},{label:"盘州市",value:"520281"}],[{label:"红花岗区",value:"520302"},{label:"汇川区",value:"520303"},{label:"播州区",value:"520304"},{label:"桐梓县",value:"520322"},{label:"绥阳县",value:"520323"},{label:"正安县",value:"520324"},{label:"道真仡佬族苗族自治县",value:"520325"},{label:"务川仡佬族苗族自治县",value:"520326"},{label:"凤冈县",value:"520327"},{label:"湄潭县",value:"520328"},{label:"余庆县",value:"520329"},{label:"习水县",value:"520330"},{label:"赤水市",value:"520381"},{label:"仁怀市",value:"520382"}],[{label:"西秀区",value:"520402"},{label:"平坝区",value:"520403"},{label:"普定县",value:"520422"},{label:"镇宁布依族苗族自治县",value:"520423"},{label:"关岭布依族苗族自治县",value:"520424"},{label:"紫云苗族布依族自治县",value:"520425"}],[{label:"七星关区",value:"520502"},{label:"大方县",value:"520521"},{label:"黔西县",value:"520522"},{label:"金沙县",value:"520523"},{label:"织金县",value:"520524"},{label:"纳雍县",value:"520525"},{label:"威宁彝族回族苗族自治县",value:"520526"},{label:"赫章县",value:"520527"}],[{label:"碧江区",value:"520602"},{label:"万山区",value:"520603"},{label:"江口县",value:"520621"},{label:"玉屏侗族自治县",value:"520622"},{label:"石阡县",value:"520623"},{label:"思南县",value:"520624"},{label:"印江土家族苗族自治县",value:"520625"},{label:"德江县",value:"520626"},{label:"沿河土家族自治县",value:"520627"},{label:"松桃苗族自治县",value:"520628"}],[{label:"兴义市",value:"522301"},{label:"兴仁县",value:"522322"},{label:"普安县",value:"522323"},{label:"晴隆县",value:"522324"},{label:"贞丰县",value:"522325"},{label:"望谟县",value:"522326"},{label:"册亨县",value:"522327"},{label:"安龙县",value:"522328"}],[{label:"凯里市",value:"522601"},{label:"黄平县",value:"522622"},{label:"施秉县",value:"522623"},{label:"三穗县",value:"522624"},{label:"镇远县",value:"522625"},{label:"岑巩县",value:"522626"},{label:"天柱县",value:"522627"},{label:"锦屏县",value:"522628"},{label:"剑河县",value:"522629"},{label:"台江县",value:"522630"},{label:"黎平县",value:"522631"},{label:"榕江县",value:"522632"},{label:"从江县",value:"522633"},{label:"雷山县",value:"522634"},{label:"麻江县",value:"522635"},{label:"丹寨县",value:"522636"}],[{label:"都匀市",value:"522701"},{label:"福泉市",value:"522702"},{label:"荔波县",value:"522722"},{label:"贵定县",value:"522723"},{label:"瓮安县",value:"522725"},{label:"独山县",value:"522726"},{label:"平塘县",value:"522727"},{label:"罗甸县",value:"522728"},{label:"长顺县",value:"522729"},{label:"龙里县",value:"522730"},{label:"惠水县",value:"522731"},{label:"三都水族自治县",value:"522732"}]],[[{label:"五华区",value:"530102"},{label:"盘龙区",value:"530103"},{label:"官渡区",value:"530111"},{label:"西山区",value:"530112"},{label:"东川区",value:"530113"},{label:"呈贡区",value:"530114"},{label:"晋宁区",value:"530115"},{label:"富民县",value:"530124"},{label:"宜良县",value:"530125"},{label:"石林彝族自治县",value:"530126"},{label:"嵩明县",value:"530127"},{label:"禄劝彝族苗族自治县",value:"530128"},{label:"寻甸回族彝族自治县",value:"530129"},{label:"安宁市",value:"530181"}],[{label:"麒麟区",value:"530302"},{label:"沾益区",value:"530303"},{label:"马龙县",value:"530321"},{label:"陆良县",value:"530322"},{label:"师宗县",value:"530323"},{label:"罗平县",value:"530324"},{label:"富源县",value:"530325"},{label:"会泽县",value:"530326"},{label:"宣威市",value:"530381"}],[{label:"红塔区",value:"530402"},{label:"江川区",value:"530403"},{label:"澄江县",value:"530422"},{label:"通海县",value:"530423"},{label:"华宁县",value:"530424"},{label:"易门县",value:"530425"},{label:"峨山彝族自治县",value:"530426"},{label:"新平彝族傣族自治县",value:"530427"},{label:"元江哈尼族彝族傣族自治县",value:"530428"}],[{label:"隆阳区",value:"530502"},{label:"施甸县",value:"530521"},{label:"龙陵县",value:"530523"},{label:"昌宁县",value:"530524"},{label:"腾冲市",value:"530581"}],[{label:"昭阳区",value:"530602"},{label:"鲁甸县",value:"530621"},{label:"巧家县",value:"530622"},{label:"盐津县",value:"530623"},{label:"大关县",value:"530624"},{label:"永善县",value:"530625"},{label:"绥江县",value:"530626"},{label:"镇雄县",value:"530627"},{label:"彝良县",value:"530628"},{label:"威信县",value:"530629"},{label:"水富县",value:"530630"}],[{label:"古城区",value:"530702"},{label:"玉龙纳西族自治县",value:"530721"},{label:"永胜县",value:"530722"},{label:"华坪县",value:"530723"},{label:"宁蒗彝族自治县",value:"530724"}],[{label:"思茅区",value:"530802"},{label:"宁洱哈尼族彝族自治县",value:"530821"},{label:"墨江哈尼族自治县",value:"530822"},{label:"景东彝族自治县",value:"530823"},{label:"景谷傣族彝族自治县",value:"530824"},{label:"镇沅彝族哈尼族拉祜族自治县",value:"530825"},{label:"江城哈尼族彝族自治县",value:"530826"},{label:"孟连傣族拉祜族佤族自治县",value:"530827"},{label:"澜沧拉祜族自治县",value:"530828"},{label:"西盟佤族自治县",value:"530829"}],[{label:"临翔区",value:"530902"},{label:"凤庆县",value:"530921"},{label:"云县",value:"530922"},{label:"永德县",value:"530923"},{label:"镇康县",value:"530924"},{label:"双江拉祜族佤族布朗族傣族自治县",value:"530925"},{label:"耿马傣族佤族自治县",value:"530926"},{label:"沧源佤族自治县",value:"530927"}],[{label:"楚雄市",value:"532301"},{label:"双柏县",value:"532322"},{label:"牟定县",value:"532323"},{label:"南华县",value:"532324"},{label:"姚安县",value:"532325"},{label:"大姚县",value:"532326"},{label:"永仁县",value:"532327"},{label:"元谋县",value:"532328"},{label:"武定县",value:"532329"},{label:"禄丰县",value:"532331"}],[{label:"个旧市",value:"532501"},{label:"开远市",value:"532502"},{label:"蒙自市",value:"532503"},{label:"弥勒市",value:"532504"},{label:"屏边苗族自治县",value:"532523"},{label:"建水县",value:"532524"},{label:"石屏县",value:"532525"},{label:"泸西县",value:"532527"},{label:"元阳县",value:"532528"},{label:"红河县",value:"532529"},{label:"金平苗族瑶族傣族自治县",value:"532530"},{label:"绿春县",value:"532531"},{label:"河口瑶族自治县",value:"532532"}],[{label:"文山市",value:"532601"},{label:"砚山县",value:"532622"},{label:"西畴县",value:"532623"},{label:"麻栗坡县",value:"532624"},{label:"马关县",value:"532625"},{label:"丘北县",value:"532626"},{label:"广南县",value:"532627"},{label:"富宁县",value:"532628"}],[{label:"景洪市",value:"532801"},{label:"勐海县",value:"532822"},{label:"勐腊县",value:"532823"}],[{label:"大理市",value:"532901"},{label:"漾濞彝族自治县",value:"532922"},{label:"祥云县",value:"532923"},{label:"宾川县",value:"532924"},{label:"弥渡县",value:"532925"},{label:"南涧彝族自治县",value:"532926"},{label:"巍山彝族回族自治县",value:"532927"},{label:"永平县",value:"532928"},{label:"云龙县",value:"532929"},{label:"洱源县",value:"532930"},{label:"剑川县",value:"532931"},{label:"鹤庆县",value:"532932"}],[{label:"瑞丽市",value:"533102"},{label:"芒市",value:"533103"},{label:"梁河县",value:"533122"},{label:"盈江县",value:"533123"},{label:"陇川县",value:"533124"}],[{label:"泸水市",value:"533301"},{label:"福贡县",value:"533323"},{label:"贡山独龙族怒族自治县",value:"533324"},{label:"兰坪白族普米族自治县",value:"533325"}],[{label:"香格里拉市",value:"533401"},{label:"德钦县",value:"533422"},{label:"维西傈僳族自治县",value:"533423"}]],[[{label:"城关区",value:"540102"},{label:"堆龙德庆区",value:"540103"},{label:"林周县",value:"540121"},{label:"当雄县",value:"540122"},{label:"尼木县",value:"540123"},{label:"曲水县",value:"540124"},{label:"达孜县",value:"540126"},{label:"墨竹工卡县",value:"540127"},{label:"格尔木藏青工业园区",value:"540171"},{label:"拉萨经济技术开发区",value:"540172"},{label:"西藏文化旅游创意园区",value:"540173"},{label:"达孜工业园区",value:"540174"}],[{label:"桑珠孜区",value:"540202"},{label:"南木林县",value:"540221"},{label:"江孜县",value:"540222"},{label:"定日县",value:"540223"},{label:"萨迦县",value:"540224"},{label:"拉孜县",value:"540225"},{label:"昂仁县",value:"540226"},{label:"谢通门县",value:"540227"},{label:"白朗县",value:"540228"},{label:"仁布县",value:"540229"},{label:"康马县",value:"540230"},{label:"定结县",value:"540231"},{label:"仲巴县",value:"540232"},{label:"亚东县",value:"540233"},{label:"吉隆县",value:"540234"},{label:"聂拉木县",value:"540235"},{label:"萨嘎县",value:"540236"},{label:"岗巴县",value:"540237"}],[{label:"卡若区",value:"540302"},{label:"江达县",value:"540321"},{label:"贡觉县",value:"540322"},{label:"类乌齐县",value:"540323"},{label:"丁青县",value:"540324"},{label:"察雅县",value:"540325"},{label:"八宿县",value:"540326"},{label:"左贡县",value:"540327"},{label:"芒康县",value:"540328"},{label:"洛隆县",value:"540329"},{label:"边坝县",value:"540330"}],[{label:"巴宜区",value:"540402"},{label:"工布江达县",value:"540421"},{label:"米林县",value:"540422"},{label:"墨脱县",value:"540423"},{label:"波密县",value:"540424"},{label:"察隅县",value:"540425"},{label:"朗县",value:"540426"}],[{label:"乃东区",value:"540502"},{label:"扎囊县",value:"540521"},{label:"贡嘎县",value:"540522"},{label:"桑日县",value:"540523"},{label:"琼结县",value:"540524"},{label:"曲松县",value:"540525"},{label:"措美县",value:"540526"},{label:"洛扎县",value:"540527"},{label:"加查县",value:"540528"},{label:"隆子县",value:"540529"},{label:"错那县",value:"540530"},{label:"浪卡子县",value:"540531"}],[{label:"那曲县",value:"542421"},{label:"嘉黎县",value:"542422"},{label:"比如县",value:"542423"},{label:"聂荣县",value:"542424"},{label:"安多县",value:"542425"},{label:"申扎县",value:"542426"},{label:"索县",value:"542427"},{label:"班戈县",value:"542428"},{label:"巴青县",value:"542429"},{label:"尼玛县",value:"542430"},{label:"双湖县",value:"542431"}],[{label:"普兰县",value:"542521"},{label:"札达县",value:"542522"},{label:"噶尔县",value:"542523"},{label:"日土县",value:"542524"},{label:"革吉县",value:"542525"},{label:"改则县",value:"542526"},{label:"措勤县",value:"542527"}]],[[{label:"新城区",value:"610102"},{label:"碑林区",value:"610103"},{label:"莲湖区",value:"610104"},{label:"灞桥区",value:"610111"},{label:"未央区",value:"610112"},{label:"雁塔区",value:"610113"},{label:"阎良区",value:"610114"},{label:"临潼区",value:"610115"},{label:"长安区",value:"610116"},{label:"高陵区",value:"610117"},{label:"鄠邑区",value:"610118"},{label:"蓝田县",value:"610122"},{label:"周至县",value:"610124"}],[{label:"王益区",value:"610202"},{label:"印台区",value:"610203"},{label:"耀州区",value:"610204"},{label:"宜君县",value:"610222"}],[{label:"渭滨区",value:"610302"},{label:"金台区",value:"610303"},{label:"陈仓区",value:"610304"},{label:"凤翔县",value:"610322"},{label:"岐山县",value:"610323"},{label:"扶风县",value:"610324"},{label:"眉县",value:"610326"},{label:"陇县",value:"610327"},{label:"千阳县",value:"610328"},{label:"麟游县",value:"610329"},{label:"凤县",value:"610330"},{label:"太白县",value:"610331"}],[{label:"秦都区",value:"610402"},{label:"杨陵区",value:"610403"},{label:"渭城区",value:"610404"},{label:"三原县",value:"610422"},{label:"泾阳县",value:"610423"},{label:"乾县",value:"610424"},{label:"礼泉县",value:"610425"},{label:"永寿县",value:"610426"},{label:"彬县",value:"610427"},{label:"长武县",value:"610428"},{label:"旬邑县",value:"610429"},{label:"淳化县",value:"610430"},{label:"武功县",value:"610431"},{label:"兴平市",value:"610481"}],[{label:"临渭区",value:"610502"},{label:"华州区",value:"610503"},{label:"潼关县",value:"610522"},{label:"大荔县",value:"610523"},{label:"合阳县",value:"610524"},{label:"澄城县",value:"610525"},{label:"蒲城县",value:"610526"},{label:"白水县",value:"610527"},{label:"富平县",value:"610528"},{label:"韩城市",value:"610581"},{label:"华阴市",value:"610582"}],[{label:"宝塔区",value:"610602"},{label:"安塞区",value:"610603"},{label:"延长县",value:"610621"},{label:"延川县",value:"610622"},{label:"子长县",value:"610623"},{label:"志丹县",value:"610625"},{label:"吴起县",value:"610626"},{label:"甘泉县",value:"610627"},{label:"富县",value:"610628"},{label:"洛川县",value:"610629"},{label:"宜川县",value:"610630"},{label:"黄龙县",value:"610631"},{label:"黄陵县",value:"610632"}],[{label:"汉台区",value:"610702"},{label:"南郑区",value:"610703"},{label:"城固县",value:"610722"},{label:"洋县",value:"610723"},{label:"西乡县",value:"610724"},{label:"勉县",value:"610725"},{label:"宁强县",value:"610726"},{label:"略阳县",value:"610727"},{label:"镇巴县",value:"610728"},{label:"留坝县",value:"610729"},{label:"佛坪县",value:"610730"}],[{label:"榆阳区",value:"610802"},{label:"横山区",value:"610803"},{label:"府谷县",value:"610822"},{label:"靖边县",value:"610824"},{label:"定边县",value:"610825"},{label:"绥德县",value:"610826"},{label:"米脂县",value:"610827"},{label:"佳县",value:"610828"},{label:"吴堡县",value:"610829"},{label:"清涧县",value:"610830"},{label:"子洲县",value:"610831"},{label:"神木市",value:"610881"}],[{label:"汉滨区",value:"610902"},{label:"汉阴县",value:"610921"},{label:"石泉县",value:"610922"},{label:"宁陕县",value:"610923"},{label:"紫阳县",value:"610924"},{label:"岚皋县",value:"610925"},{label:"平利县",value:"610926"},{label:"镇坪县",value:"610927"},{label:"旬阳县",value:"610928"},{label:"白河县",value:"610929"}],[{label:"商州区",value:"611002"},{label:"洛南县",value:"611021"},{label:"丹凤县",value:"611022"},{label:"商南县",value:"611023"},{label:"山阳县",value:"611024"},{label:"镇安县",value:"611025"},{label:"柞水县",value:"611026"}]],[[{label:"城关区",value:"620102"},{label:"七里河区",value:"620103"},{label:"西固区",value:"620104"},{label:"安宁区",value:"620105"},{label:"红古区",value:"620111"},{label:"永登县",value:"620121"},{label:"皋兰县",value:"620122"},{label:"榆中县",value:"620123"},{label:"兰州新区",value:"620171"}],[{label:"嘉峪关市",value:"620201"}],[{label:"金川区",value:"620302"},{label:"永昌县",value:"620321"}],[{label:"白银区",value:"620402"},{label:"平川区",value:"620403"},{label:"靖远县",value:"620421"},{label:"会宁县",value:"620422"},{label:"景泰县",value:"620423"}],[{label:"秦州区",value:"620502"},{label:"麦积区",value:"620503"},{label:"清水县",value:"620521"},{label:"秦安县",value:"620522"},{label:"甘谷县",value:"620523"},{label:"武山县",value:"620524"},{label:"张家川回族自治县",value:"620525"}],[{label:"凉州区",value:"620602"},{label:"民勤县",value:"620621"},{label:"古浪县",value:"620622"},{label:"天祝藏族自治县",value:"620623"}],[{label:"甘州区",value:"620702"},{label:"肃南裕固族自治县",value:"620721"},{label:"民乐县",value:"620722"},{label:"临泽县",value:"620723"},{label:"高台县",value:"620724"},{label:"山丹县",value:"620725"}],[{label:"崆峒区",value:"620802"},{label:"泾川县",value:"620821"},{label:"灵台县",value:"620822"},{label:"崇信县",value:"620823"},{label:"华亭县",value:"620824"},{label:"庄浪县",value:"620825"},{label:"静宁县",value:"620826"},{label:"平凉工业园区",value:"620871"}],[{label:"肃州区",value:"620902"},{label:"金塔县",value:"620921"},{label:"瓜州县",value:"620922"},{label:"肃北蒙古族自治县",value:"620923"},{label:"阿克塞哈萨克族自治县",value:"620924"},{label:"玉门市",value:"620981"},{label:"敦煌市",value:"620982"}],[{label:"西峰区",value:"621002"},{label:"庆城县",value:"621021"},{label:"环县",value:"621022"},{label:"华池县",value:"621023"},{label:"合水县",value:"621024"},{label:"正宁县",value:"621025"},{label:"宁县",value:"621026"},{label:"镇原县",value:"621027"}],[{label:"安定区",value:"621102"},{label:"通渭县",value:"621121"},{label:"陇西县",value:"621122"},{label:"渭源县",value:"621123"},{label:"临洮县",value:"621124"},{label:"漳县",value:"621125"},{label:"岷县",value:"621126"}],[{label:"武都区",value:"621202"},{label:"成县",value:"621221"},{label:"文县",value:"621222"},{label:"宕昌县",value:"621223"},{label:"康县",value:"621224"},{label:"西和县",value:"621225"},{label:"礼县",value:"621226"},{label:"徽县",value:"621227"},{label:"两当县",value:"621228"}],[{label:"临夏市",value:"622901"},{label:"临夏县",value:"622921"},{label:"康乐县",value:"622922"},{label:"永靖县",value:"622923"},{label:"广河县",value:"622924"},{label:"和政县",value:"622925"},{label:"东乡族自治县",value:"622926"},{label:"积石山保安族东乡族撒拉族自治县",value:"622927"}],[{label:"合作市",value:"623001"},{label:"临潭县",value:"623021"},{label:"卓尼县",value:"623022"},{label:"舟曲县",value:"623023"},{label:"迭部县",value:"623024"},{label:"玛曲县",value:"623025"},{label:"碌曲县",value:"623026"},{label:"夏河县",value:"623027"}]],[[{label:"城东区",value:"630102"},{label:"城中区",value:"630103"},{label:"城西区",value:"630104"},{label:"城北区",value:"630105"},{label:"大通回族土族自治县",value:"630121"},{label:"湟中县",value:"630122"},{label:"湟源县",value:"630123"}],[{label:"乐都区",value:"630202"},{label:"平安区",value:"630203"},{label:"民和回族土族自治县",value:"630222"},{label:"互助土族自治县",value:"630223"},{label:"化隆回族自治县",value:"630224"},{label:"循化撒拉族自治县",value:"630225"}],[{label:"门源回族自治县",value:"632221"},{label:"祁连县",value:"632222"},{label:"海晏县",value:"632223"},{label:"刚察县",value:"632224"}],[{label:"同仁县",value:"632321"},{label:"尖扎县",value:"632322"},{label:"泽库县",value:"632323"},{label:"河南蒙古族自治县",value:"632324"}],[{label:"共和县",value:"632521"},{label:"同德县",value:"632522"},{label:"贵德县",value:"632523"},{label:"兴海县",value:"632524"},{label:"贵南县",value:"632525"}],[{label:"玛沁县",value:"632621"},{label:"班玛县",value:"632622"},{label:"甘德县",value:"632623"},{label:"达日县",value:"632624"},{label:"久治县",value:"632625"},{label:"玛多县",value:"632626"}],[{label:"玉树市",value:"632701"},{label:"杂多县",value:"632722"},{label:"称多县",value:"632723"},{label:"治多县",value:"632724"},{label:"囊谦县",value:"632725"},{label:"曲麻莱县",value:"632726"}],[{label:"格尔木市",value:"632801"},{label:"德令哈市",value:"632802"},{label:"乌兰县",value:"632821"},{label:"都兰县",value:"632822"},{label:"天峻县",value:"632823"},{label:"大柴旦行政委员会",value:"632857"},{label:"冷湖行政委员会",value:"632858"},{label:"茫崖行政委员会",value:"632859"}]],[[{label:"兴庆区",value:"640104"},{label:"西夏区",value:"640105"},{label:"金凤区",value:"640106"},{label:"永宁县",value:"640121"},{label:"贺兰县",value:"640122"},{label:"灵武市",value:"640181"}],[{label:"大武口区",value:"640202"},{label:"惠农区",value:"640205"},{label:"平罗县",value:"640221"}],[{label:"利通区",value:"640302"},{label:"红寺堡区",value:"640303"},{label:"盐池县",value:"640323"},{label:"同心县",value:"640324"},{label:"青铜峡市",value:"640381"}],[{label:"原州区",value:"640402"},{label:"西吉县",value:"640422"},{label:"隆德县",value:"640423"},{label:"泾源县",value:"640424"},{label:"彭阳县",value:"640425"}],[{label:"沙坡头区",value:"640502"},{label:"中宁县",value:"640521"},{label:"海原县",value:"640522"}]],[[{label:"天山区",value:"650102"},{label:"沙依巴克区",value:"650103"},{label:"新市区",value:"650104"},{label:"水磨沟区",value:"650105"},{label:"头屯河区",value:"650106"},{label:"达坂城区",value:"650107"},{label:"米东区",value:"650109"},{label:"乌鲁木齐县",value:"650121"},{label:"乌鲁木齐经济技术开发区",value:"650171"},{label:"乌鲁木齐高新技术产业开发区",value:"650172"}],[{label:"独山子区",value:"650202"},{label:"克拉玛依区",value:"650203"},{label:"白碱滩区",value:"650204"},{label:"乌尔禾区",value:"650205"}],[{label:"高昌区",value:"650402"},{label:"鄯善县",value:"650421"},{label:"托克逊县",value:"650422"}],[{label:"伊州区",value:"650502"},{label:"巴里坤哈萨克自治县",value:"650521"},{label:"伊吾县",value:"650522"}],[{label:"昌吉市",value:"652301"},{label:"阜康市",value:"652302"},{label:"呼图壁县",value:"652323"},{label:"玛纳斯县",value:"652324"},{label:"奇台县",value:"652325"},{label:"吉木萨尔县",value:"652327"},{label:"木垒哈萨克自治县",value:"652328"}],[{label:"博乐市",value:"652701"},{label:"阿拉山口市",value:"652702"},{label:"精河县",value:"652722"},{label:"温泉县",value:"652723"}],[{label:"库尔勒市",value:"652801"},{label:"轮台县",value:"652822"},{label:"尉犁县",value:"652823"},{label:"若羌县",value:"652824"},{label:"且末县",value:"652825"},{label:"焉耆回族自治县",value:"652826"},{label:"和静县",value:"652827"},{label:"和硕县",value:"652828"},{label:"博湖县",value:"652829"},{label:"库尔勒经济技术开发区",value:"652871"}],[{label:"阿克苏市",value:"652901"},{label:"温宿县",value:"652922"},{label:"库车县",value:"652923"},{label:"沙雅县",value:"652924"},{label:"新和县",value:"652925"},{label:"拜城县",value:"652926"},{label:"乌什县",value:"652927"},{label:"阿瓦提县",value:"652928"},{label:"柯坪县",value:"652929"}],[{label:"阿图什市",value:"653001"},{label:"阿克陶县",value:"653022"},{label:"阿合奇县",value:"653023"},{label:"乌恰县",value:"653024"}],[{label:"喀什市",value:"653101"},{label:"疏附县",value:"653121"},{label:"疏勒县",value:"653122"},{label:"英吉沙县",value:"653123"},{label:"泽普县",value:"653124"},{label:"莎车县",value:"653125"},{label:"叶城县",value:"653126"},{label:"麦盖提县",value:"653127"},{label:"岳普湖县",value:"653128"},{label:"伽师县",value:"653129"},{label:"巴楚县",value:"653130"},{label:"塔什库尔干塔吉克自治县",value:"653131"}],[{label:"和田市",value:"653201"},{label:"和田县",value:"653221"},{label:"墨玉县",value:"653222"},{label:"皮山县",value:"653223"},{label:"洛浦县",value:"653224"},{label:"策勒县",value:"653225"},{label:"于田县",value:"653226"},{label:"民丰县",value:"653227"}],[{label:"伊宁市",value:"654002"},{label:"奎屯市",value:"654003"},{label:"霍尔果斯市",value:"654004"},{label:"伊宁县",value:"654021"},{label:"察布查尔锡伯自治县",value:"654022"},{label:"霍城县",value:"654023"},{label:"巩留县",value:"654024"},{label:"新源县",value:"654025"},{label:"昭苏县",value:"654026"},{label:"特克斯县",value:"654027"},{label:"尼勒克县",value:"654028"}],[{label:"塔城市",value:"654201"},{label:"乌苏市",value:"654202"},{label:"额敏县",value:"654221"},{label:"沙湾县",value:"654223"},{label:"托里县",value:"654224"},{label:"裕民县",value:"654225"},{label:"和布克赛尔蒙古自治县",value:"654226"}],[{label:"阿勒泰市",value:"654301"},{label:"布尔津县",value:"654321"},{label:"富蕴县",value:"654322"},{label:"福海县",value:"654323"},{label:"哈巴河县",value:"654324"},{label:"青河县",value:"654325"},{label:"吉木乃县",value:"654326"}],[{label:"石河子市",value:"659001"},{label:"阿拉尔市",value:"659002"},{label:"图木舒克市",value:"659003"},{label:"五家渠市",value:"659004"},{label:"铁门关市",value:"659006"}]],[[{label:"台北",value:"660101"}],[{label:"高雄",value:"660201"}],[{label:"基隆",value:"660301"}],[{label:"台中",value:"660401"}],[{label:"台南",value:"660501"}],[{label:"新竹",value:"660601"}],[{label:"嘉义",value:"660701"}],[{label:"宜兰",value:"660801"}],[{label:"桃园",value:"660901"}],[{label:"苗栗",value:"661001"}],[{label:"彰化",value:"661101"}],[{label:"南投",value:"661201"}],[{label:"云林",value:"661301"}],[{label:"屏东",value:"661401"}],[{label:"台东",value:"661501"}],[{label:"花莲",value:"661601"}],[{label:"澎湖",value:"661701"}]],[[{label:"香港岛",value:"670101"}],[{label:"九龙",value:"670201"}],[{label:"新界",value:"670301"}]],[[{label:"澳门半岛",value:"680101"}],[{label:"氹仔岛",value:"680201"}],[{label:"路环岛",value:"680301"}],[{label:"路氹城",value:"680401"}]]]},"24c4":function(l,e,a){var u=a("b2c6").getSymbolSize;e.getRowColCoords=function(l){if(1===l)return[];for(var e=Math.floor(l/7)+2,a=u(l),v=145===a?26:2*Math.ceil((a-13)/(2*e-2)),b=[a-7],t=1;t<e-1;t++)b[t]=b[t-1]-v;return b.push(6),b.reverse()},e.getPositions=function(l){for(var a=[],u=e.getRowColCoords(l),v=u.length,b=0;b<v;b++)for(var t=0;t<v;t++)0===b&&0===t||0===b&&t===v-1||b===v-1&&0===t||a.push([u[b],u[t]]);return a}},"29d3":function(l,e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};function a(l,a,u){switch(l){case e.Patterns.PATTERN000:return(a+u)%2==0;case e.Patterns.PATTERN001:return a%2==0;case e.Patterns.PATTERN010:return u%3==0;case e.Patterns.PATTERN011:return(a+u)%3==0;case e.Patterns.PATTERN100:return(Math.floor(a/2)+Math.floor(u/3))%2==0;case e.Patterns.PATTERN101:return a*u%2+a*u%3==0;case e.Patterns.PATTERN110:return(a*u%2+a*u%3)%2==0;case e.Patterns.PATTERN111:return(a*u%3+(a+u)%2)%2==0;default:throw new Error("bad maskPattern:"+l)}}e.isValid=function(l){return null!=l&&""!==l&&!isNaN(l)&&l>=0&&l<=7},e.from=function(l){return e.isValid(l)?parseInt(l,10):void 0},e.getPenaltyN1=function(l){for(var e=l.size,a=0,u=0,v=0,b=null,t=null,r=0;r<e;r++){u=v=0,b=t=null;for(var n=0;n<e;n++){var o=l.get(r,n);o===b?u++:(u>=5&&(a+=u-5+3),b=o,u=1),(o=l.get(n,r))===t?v++:(v>=5&&(a+=v-5+3),t=o,v=1)}u>=5&&(a+=u-5+3),v>=5&&(a+=v-5+3)}return a},e.getPenaltyN2=function(l){for(var e=l.size,a=0,u=0;u<e-1;u++)for(var v=0;v<e-1;v++){var b=l.get(u,v)+l.get(u,v+1)+l.get(u+1,v)+l.get(u+1,v+1);4!==b&&0!==b||a++}return 3*a},e.getPenaltyN3=function(l){for(var e=l.size,a=0,u=0,v=0,b=0;b<e;b++){u=v=0;for(var t=0;t<e;t++)u=u<<1&2047|l.get(b,t),t>=10&&(1488===u||93===u)&&a++,v=v<<1&2047|l.get(t,b),t>=10&&(1488===v||93===v)&&a++}return 40*a},e.getPenaltyN4=function(l){for(var e=0,a=l.data.length,u=0;u<a;u++)e+=l.data[u];return 10*Math.abs(Math.ceil(100*e/a/5)-10)},e.applyMask=function(l,e){for(var u=e.size,v=0;v<u;v++)for(var b=0;b<u;b++)e.isReserved(b,v)||e.xor(b,v,a(l,b,v))},e.getBestMask=function(l,a){for(var u=Object.keys(e.Patterns).length,v=0,b=1/0,t=0;t<u;t++){a(t),e.applyMask(t,l);var r=e.getPenaltyN1(l)+e.getPenaltyN2(l)+e.getPenaltyN3(l)+e.getPenaltyN4(l);e.applyMask(t,l),r<b&&(b=r,v=t)}return v}},"312a":function(l,e,a){var u=a("02c0");e.render=function(l,e,a){var v=a,b=e;void 0!==v||e&&e.getContext||(v=e,e=void 0),e||(b=function(){try{return document.createElement("canvas")}catch(l){throw new Error("You need to specify a canvas element")}}()),v=u.getOptions(v);var t=u.getImageWidth(l.modules.size,v),r=b.getContext("2d"),n=r.createImageData(t,t);return u.qrToImageData(n.data,l,v),function(l,e,a){l.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=a,e.width=a,e.style.height=a+"px",e.style.width=a+"px"}(r,b,t),r.putImageData(n,0,0),b},e.renderToDataURL=function(l,a,u){var v=u;void 0!==v||a&&a.getContext||(v=a,a=void 0),v||(v={});var b=e.render(l,a,v),t=v.type||"image/png",r=v.rendererOpts||{};return b.toDataURL(t,r.quality)}},"3fe25":function(l,e,a){var u=a("52d0"),v=a("81d7"),b=a("4ed1"),t=a("04eb"),r=a("b75e"),n=a("603a"),o=a("b2c6"),i=a("7225");function s(l){return unescape(encodeURIComponent(l)).length}function f(l,e,a){for(var u,v=[];null!==(u=l.exec(a));)v.push({data:u[0],index:u.index,mode:e,length:u[0].length});return v}function c(l){var e,a,v=f(n.NUMERIC,u.NUMERIC,l),b=f(n.ALPHANUMERIC,u.ALPHANUMERIC,l);return o.isKanjiModeEnabled()?(e=f(n.BYTE,u.BYTE,l),a=f(n.KANJI,u.KANJI,l)):(e=f(n.BYTE_KANJI,u.BYTE,l),a=[]),v.concat(b,e,a).sort((function(l,e){return l.index-e.index})).map((function(l){return{data:l.data,mode:l.mode,length:l.length}}))}function d(l,e){switch(e){case u.NUMERIC:return v.getBitsLength(l);case u.ALPHANUMERIC:return b.getBitsLength(l);case u.KANJI:return r.getBitsLength(l);case u.BYTE:return t.getBitsLength(l)}}function h(l){for(var e=[],a=0;a<l.length;a++){var v=l[a];switch(v.mode){case u.NUMERIC:e.push([v,{data:v.data,mode:u.ALPHANUMERIC,length:v.length},{data:v.data,mode:u.BYTE,length:v.length}]);break;case u.ALPHANUMERIC:e.push([v,{data:v.data,mode:u.BYTE,length:v.length}]);break;case u.KANJI:e.push([v,{data:v.data,mode:u.BYTE,length:s(v.data)}]);break;case u.BYTE:e.push([{data:v.data,mode:u.BYTE,length:s(v.data)}])}}return e}function g(l,e){for(var a={},v={start:{}},b=["start"],t=0;t<l.length;t++){for(var r=l[t],n=[],o=0;o<r.length;o++){var i=r[o],s=""+t+o;n.push(s),a[s]={node:i,lastCount:0},v[s]={};for(var f=0;f<b.length;f++){var c=b[f];a[c]&&a[c].node.mode===i.mode?(v[c][s]=d(a[c].lastCount+i.length,i.mode)-d(a[c].lastCount,i.mode),a[c].lastCount+=i.length):(a[c]&&(a[c].lastCount=i.length),v[c][s]=d(i.length,i.mode)+4+u.getCharCountIndicator(i.mode,e))}}b=n}for(var h=0;h<b.length;h++)v[b[h]].end=0;return{map:v,table:a}}function p(l,e){var a,n=u.getBestModeForData(l);if((a=u.from(e,n))!==u.BYTE&&a.bit<n.bit)throw new Error('"'+l+'" cannot be encoded with mode '+u.toString(a)+".\n Suggested mode is: "+u.toString(n));switch(a!==u.KANJI||o.isKanjiModeEnabled()||(a=u.BYTE),a){case u.NUMERIC:return new v(l);case u.ALPHANUMERIC:return new b(l);case u.KANJI:return new r(l);case u.BYTE:return new t(l)}}e.fromArray=function(l){return l.reduce((function(l,e){return"string"==typeof e?l.push(p(e,null)):e.data&&l.push(p(e.data,e.mode)),l}),[])},e.fromString=function(l,a){for(var u=g(h(c(l,o.isKanjiModeEnabled())),a),v=i.find_path(u.map,"start","end"),b=[],t=1;t<v.length-1;t++)b.push(u.table[v[t]].node);return e.fromArray(function(l){return l.reduce((function(l,e){var a=l.length-1>=0?l[l.length-1]:null;return a&&a.mode===e.mode?(l[l.length-1].data+=e.data,l):(l.push(e),l)}),[])}(b))},e.rawSplit=function(l){return e.fromArray(c(l,o.isKanjiModeEnabled()))}},"4e71":function(l,e){l.exports=function(){return"function"==typeof Promise&&Promise.prototype&&Promise.prototype.then}},"4ed1":function(l,e,a){var u=a("52d0"),v=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function b(l){this.mode=u.ALPHANUMERIC,this.data=l}b.getBitsLength=function(l){return 11*Math.floor(l/2)+l%2*6},b.prototype.getLength=function(){return this.data.length},b.prototype.getBitsLength=function(){return b.getBitsLength(this.data.length)},b.prototype.write=function(l){var e;for(e=0;e+2<=this.data.length;e+=2){var a=45*v.indexOf(this.data[e]);a+=v.indexOf(this.data[e+1]),l.put(a,11)}this.data.length%2&&l.put(v.indexOf(this.data[e]),6)},l.exports=b},"52d0":function(l,e,a){var u=a("d186"),v=a("603a");e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(l,e){if(!l.ccBits)throw new Error("Invalid mode: "+l);if(!u.isValid(e))throw new Error("Invalid version: "+e);return e>=1&&e<10?l.ccBits[0]:e<27?l.ccBits[1]:l.ccBits[2]},e.getBestModeForData=function(l){return v.testNumeric(l)?e.NUMERIC:v.testAlphanumeric(l)?e.ALPHANUMERIC:v.testKanji(l)?e.KANJI:e.BYTE},e.toString=function(l){if(l&&l.id)return l.id;throw new Error("Invalid mode")},e.isValid=function(l){return l&&l.bit&&l.ccBits},e.from=function(l,a){if(e.isValid(l))return l;try{return function(l){if("string"!=typeof l)throw new Error("Param is not a string");switch(l.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+l)}}(l)}catch(l){return a}}},"603a":function(l,e){var a="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",u="(?:(?![A-Z0-9 $%*+\\-./:]|"+(a=a.replace(/u/g,"\\u"))+")(?:.|[\r\n]))+";e.KANJI=new RegExp(a,"g"),e.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),e.BYTE=new RegExp(u,"g"),e.NUMERIC=new RegExp("[0-9]+","g"),e.ALPHANUMERIC=new RegExp("[A-Z $%*+\\-./:]+","g");var v=new RegExp("^"+a+"$"),b=new RegExp("^[0-9]+$"),t=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");e.testKanji=function(l){return v.test(l)},e.testNumeric=function(l){return b.test(l)},e.testAlphanumeric=function(l){return t.test(l)}},"61f1":function(l,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default=[[{label:"市辖区",value:"1101"}],[{label:"市辖区",value:"1201"}],[{label:"石家庄市",value:"1301"},{label:"唐山市",value:"1302"},{label:"秦皇岛市",value:"1303"},{label:"邯郸市",value:"1304"},{label:"邢台市",value:"1305"},{label:"保定市",value:"1306"},{label:"张家口市",value:"1307"},{label:"承德市",value:"1308"},{label:"沧州市",value:"1309"},{label:"廊坊市",value:"1310"},{label:"衡水市",value:"1311"}],[{label:"太原市",value:"1401"},{label:"大同市",value:"1402"},{label:"阳泉市",value:"1403"},{label:"长治市",value:"1404"},{label:"晋城市",value:"1405"},{label:"朔州市",value:"1406"},{label:"晋中市",value:"1407"},{label:"运城市",value:"1408"},{label:"忻州市",value:"1409"},{label:"临汾市",value:"1410"},{label:"吕梁市",value:"1411"}],[{label:"呼和浩特市",value:"1501"},{label:"包头市",value:"1502"},{label:"乌海市",value:"1503"},{label:"赤峰市",value:"1504"},{label:"通辽市",value:"1505"},{label:"鄂尔多斯市",value:"1506"},{label:"呼伦贝尔市",value:"1507"},{label:"巴彦淖尔市",value:"1508"},{label:"乌兰察布市",value:"1509"},{label:"兴安盟",value:"1522"},{label:"锡林郭勒盟",value:"1525"},{label:"阿拉善盟",value:"1529"}],[{label:"沈阳市",value:"2101"},{label:"大连市",value:"2102"},{label:"鞍山市",value:"2103"},{label:"抚顺市",value:"2104"},{label:"本溪市",value:"2105"},{label:"丹东市",value:"2106"},{label:"锦州市",value:"2107"},{label:"营口市",value:"2108"},{label:"阜新市",value:"2109"},{label:"辽阳市",value:"2110"},{label:"盘锦市",value:"2111"},{label:"铁岭市",value:"2112"},{label:"朝阳市",value:"2113"},{label:"葫芦岛市",value:"2114"}],[{label:"长春市",value:"2201"},{label:"吉林市",value:"2202"},{label:"四平市",value:"2203"},{label:"辽源市",value:"2204"},{label:"通化市",value:"2205"},{label:"白山市",value:"2206"},{label:"松原市",value:"2207"},{label:"白城市",value:"2208"},{label:"延边朝鲜族自治州",value:"2224"}],[{label:"哈尔滨市",value:"2301"},{label:"齐齐哈尔市",value:"2302"},{label:"鸡西市",value:"2303"},{label:"鹤岗市",value:"2304"},{label:"双鸭山市",value:"2305"},{label:"大庆市",value:"2306"},{label:"伊春市",value:"2307"},{label:"佳木斯市",value:"2308"},{label:"七台河市",value:"2309"},{label:"牡丹江市",value:"2310"},{label:"黑河市",value:"2311"},{label:"绥化市",value:"2312"},{label:"大兴安岭地区",value:"2327"}],[{label:"市辖区",value:"3101"}],[{label:"南京市",value:"3201"},{label:"无锡市",value:"3202"},{label:"徐州市",value:"3203"},{label:"常州市",value:"3204"},{label:"苏州市",value:"3205"},{label:"南通市",value:"3206"},{label:"连云港市",value:"3207"},{label:"淮安市",value:"3208"},{label:"盐城市",value:"3209"},{label:"扬州市",value:"3210"},{label:"镇江市",value:"3211"},{label:"泰州市",value:"3212"},{label:"宿迁市",value:"3213"}],[{label:"杭州市",value:"3301"},{label:"宁波市",value:"3302"},{label:"温州市",value:"3303"},{label:"嘉兴市",value:"3304"},{label:"湖州市",value:"3305"},{label:"绍兴市",value:"3306"},{label:"金华市",value:"3307"},{label:"衢州市",value:"3308"},{label:"舟山市",value:"3309"},{label:"台州市",value:"3310"},{label:"丽水市",value:"3311"}],[{label:"合肥市",value:"3401"},{label:"芜湖市",value:"3402"},{label:"蚌埠市",value:"3403"},{label:"淮南市",value:"3404"},{label:"马鞍山市",value:"3405"},{label:"淮北市",value:"3406"},{label:"铜陵市",value:"3407"},{label:"安庆市",value:"3408"},{label:"黄山市",value:"3410"},{label:"滁州市",value:"3411"},{label:"阜阳市",value:"3412"},{label:"宿州市",value:"3413"},{label:"六安市",value:"3415"},{label:"亳州市",value:"3416"},{label:"池州市",value:"3417"},{label:"宣城市",value:"3418"}],[{label:"福州市",value:"3501"},{label:"厦门市",value:"3502"},{label:"莆田市",value:"3503"},{label:"三明市",value:"3504"},{label:"泉州市",value:"3505"},{label:"漳州市",value:"3506"},{label:"南平市",value:"3507"},{label:"龙岩市",value:"3508"},{label:"宁德市",value:"3509"}],[{label:"南昌市",value:"3601"},{label:"景德镇市",value:"3602"},{label:"萍乡市",value:"3603"},{label:"九江市",value:"3604"},{label:"新余市",value:"3605"},{label:"鹰潭市",value:"3606"},{label:"赣州市",value:"3607"},{label:"吉安市",value:"3608"},{label:"宜春市",value:"3609"},{label:"抚州市",value:"3610"},{label:"上饶市",value:"3611"}],[{label:"济南市",value:"3701"},{label:"青岛市",value:"3702"},{label:"淄博市",value:"3703"},{label:"枣庄市",value:"3704"},{label:"东营市",value:"3705"},{label:"烟台市",value:"3706"},{label:"潍坊市",value:"3707"},{label:"济宁市",value:"3708"},{label:"泰安市",value:"3709"},{label:"威海市",value:"3710"},{label:"日照市",value:"3711"},{label:"莱芜市",value:"3712"},{label:"临沂市",value:"3713"},{label:"德州市",value:"3714"},{label:"聊城市",value:"3715"},{label:"滨州市",value:"3716"},{label:"菏泽市",value:"3717"}],[{label:"郑州市",value:"4101"},{label:"开封市",value:"4102"},{label:"洛阳市",value:"4103"},{label:"平顶山市",value:"4104"},{label:"安阳市",value:"4105"},{label:"鹤壁市",value:"4106"},{label:"新乡市",value:"4107"},{label:"焦作市",value:"4108"},{label:"濮阳市",value:"4109"},{label:"许昌市",value:"4110"},{label:"漯河市",value:"4111"},{label:"三门峡市",value:"4112"},{label:"南阳市",value:"4113"},{label:"商丘市",value:"4114"},{label:"信阳市",value:"4115"},{label:"周口市",value:"4116"},{label:"驻马店市",value:"4117"},{label:"省直辖县级行政区划",value:"4190"}],[{label:"武汉市",value:"4201"},{label:"黄石市",value:"4202"},{label:"十堰市",value:"4203"},{label:"宜昌市",value:"4205"},{label:"襄阳市",value:"4206"},{label:"鄂州市",value:"4207"},{label:"荆门市",value:"4208"},{label:"孝感市",value:"4209"},{label:"荆州市",value:"4210"},{label:"黄冈市",value:"4211"},{label:"咸宁市",value:"4212"},{label:"随州市",value:"4213"},{label:"恩施土家族苗族自治州",value:"4228"},{label:"省直辖县级行政区划",value:"4290"}],[{label:"长沙市",value:"4301"},{label:"株洲市",value:"4302"},{label:"湘潭市",value:"4303"},{label:"衡阳市",value:"4304"},{label:"邵阳市",value:"4305"},{label:"岳阳市",value:"4306"},{label:"常德市",value:"4307"},{label:"张家界市",value:"4308"},{label:"益阳市",value:"4309"},{label:"郴州市",value:"4310"},{label:"永州市",value:"4311"},{label:"怀化市",value:"4312"},{label:"娄底市",value:"4313"},{label:"湘西土家族苗族自治州",value:"4331"}],[{label:"广州市",value:"4401"},{label:"韶关市",value:"4402"},{label:"深圳市",value:"4403"},{label:"珠海市",value:"4404"},{label:"汕头市",value:"4405"},{label:"佛山市",value:"4406"},{label:"江门市",value:"4407"},{label:"湛江市",value:"4408"},{label:"茂名市",value:"4409"},{label:"肇庆市",value:"4412"},{label:"惠州市",value:"4413"},{label:"梅州市",value:"4414"},{label:"汕尾市",value:"4415"},{label:"河源市",value:"4416"},{label:"阳江市",value:"4417"},{label:"清远市",value:"4418"},{label:"东莞市",value:"4419"},{label:"中山市",value:"4420"},{label:"潮州市",value:"4451"},{label:"揭阳市",value:"4452"},{label:"云浮市",value:"4453"}],[{label:"南宁市",value:"4501"},{label:"柳州市",value:"4502"},{label:"桂林市",value:"4503"},{label:"梧州市",value:"4504"},{label:"北海市",value:"4505"},{label:"防城港市",value:"4506"},{label:"钦州市",value:"4507"},{label:"贵港市",value:"4508"},{label:"玉林市",value:"4509"},{label:"百色市",value:"4510"},{label:"贺州市",value:"4511"},{label:"河池市",value:"4512"},{label:"来宾市",value:"4513"},{label:"崇左市",value:"4514"}],[{label:"海口市",value:"4601"},{label:"三亚市",value:"4602"},{label:"三沙市",value:"4603"},{label:"儋州市",value:"4604"},{label:"省直辖县级行政区划",value:"4690"}],[{label:"市辖区",value:"5001"},{label:"县",value:"5002"}],[{label:"成都市",value:"5101"},{label:"自贡市",value:"5103"},{label:"攀枝花市",value:"5104"},{label:"泸州市",value:"5105"},{label:"德阳市",value:"5106"},{label:"绵阳市",value:"5107"},{label:"广元市",value:"5108"},{label:"遂宁市",value:"5109"},{label:"内江市",value:"5110"},{label:"乐山市",value:"5111"},{label:"南充市",value:"5113"},{label:"眉山市",value:"5114"},{label:"宜宾市",value:"5115"},{label:"广安市",value:"5116"},{label:"达州市",value:"5117"},{label:"雅安市",value:"5118"},{label:"巴中市",value:"5119"},{label:"资阳市",value:"5120"},{label:"阿坝藏族羌族自治州",value:"5132"},{label:"甘孜藏族自治州",value:"5133"},{label:"凉山彝族自治州",value:"5134"}],[{label:"贵阳市",value:"5201"},{label:"六盘水市",value:"5202"},{label:"遵义市",value:"5203"},{label:"安顺市",value:"5204"},{label:"毕节市",value:"5205"},{label:"铜仁市",value:"5206"},{label:"黔西南布依族苗族自治州",value:"5223"},{label:"黔东南苗族侗族自治州",value:"5226"},{label:"黔南布依族苗族自治州",value:"5227"}],[{label:"昆明市",value:"5301"},{label:"曲靖市",value:"5303"},{label:"玉溪市",value:"5304"},{label:"保山市",value:"5305"},{label:"昭通市",value:"5306"},{label:"丽江市",value:"5307"},{label:"普洱市",value:"5308"},{label:"临沧市",value:"5309"},{label:"楚雄彝族自治州",value:"5323"},{label:"红河哈尼族彝族自治州",value:"5325"},{label:"文山壮族苗族自治州",value:"5326"},{label:"西双版纳傣族自治州",value:"5328"},{label:"大理白族自治州",value:"5329"},{label:"德宏傣族景颇族自治州",value:"5331"},{label:"怒江傈僳族自治州",value:"5333"},{label:"迪庆藏族自治州",value:"5334"}],[{label:"拉萨市",value:"5401"},{label:"日喀则市",value:"5402"},{label:"昌都市",value:"5403"},{label:"林芝市",value:"5404"},{label:"山南市",value:"5405"},{label:"那曲地区",value:"5424"},{label:"阿里地区",value:"5425"}],[{label:"西安市",value:"6101"},{label:"铜川市",value:"6102"},{label:"宝鸡市",value:"6103"},{label:"咸阳市",value:"6104"},{label:"渭南市",value:"6105"},{label:"延安市",value:"6106"},{label:"汉中市",value:"6107"},{label:"榆林市",value:"6108"},{label:"安康市",value:"6109"},{label:"商洛市",value:"6110"}],[{label:"兰州市",value:"6201"},{label:"嘉峪关市",value:"6202"},{label:"金昌市",value:"6203"},{label:"白银市",value:"6204"},{label:"天水市",value:"6205"},{label:"武威市",value:"6206"},{label:"张掖市",value:"6207"},{label:"平凉市",value:"6208"},{label:"酒泉市",value:"6209"},{label:"庆阳市",value:"6210"},{label:"定西市",value:"6211"},{label:"陇南市",value:"6212"},{label:"临夏回族自治州",value:"6229"},{label:"甘南藏族自治州",value:"6230"}],[{label:"西宁市",value:"6301"},{label:"海东市",value:"6302"},{label:"海北藏族自治州",value:"6322"},{label:"黄南藏族自治州",value:"6323"},{label:"海南藏族自治州",value:"6325"},{label:"果洛藏族自治州",value:"6326"},{label:"玉树藏族自治州",value:"6327"},{label:"海西蒙古族藏族自治州",value:"6328"}],[{label:"银川市",value:"6401"},{label:"石嘴山市",value:"6402"},{label:"吴忠市",value:"6403"},{label:"固原市",value:"6404"},{label:"中卫市",value:"6405"}],[{label:"乌鲁木齐市",value:"6501"},{label:"克拉玛依市",value:"6502"},{label:"吐鲁番市",value:"6504"},{label:"哈密市",value:"6505"},{label:"昌吉回族自治州",value:"6523"},{label:"博尔塔拉蒙古自治州",value:"6527"},{label:"巴音郭楞蒙古自治州",value:"6528"},{label:"阿克苏地区",value:"6529"},{label:"克孜勒苏柯尔克孜自治州",value:"6530"},{label:"喀什地区",value:"6531"},{label:"和田地区",value:"6532"},{label:"伊犁哈萨克自治州",value:"6540"},{label:"塔城地区",value:"6542"},{label:"阿勒泰地区",value:"6543"},{label:"自治区直辖县级行政区划",value:"6590"}],[{label:"台北",value:"6601"},{label:"高雄",value:"6602"},{label:"基隆",value:"6603"},{label:"台中",value:"6604"},{label:"台南",value:"6605"},{label:"新竹",value:"6606"},{label:"嘉义",value:"6607"},{label:"宜兰",value:"6608"},{label:"桃园",value:"6609"},{label:"苗栗",value:"6610"},{label:"彰化",value:"6611"},{label:"南投",value:"6612"},{label:"云林",value:"6613"},{label:"屏东",value:"6614"},{label:"台东",value:"6615"},{label:"花莲",value:"6616"},{label:"澎湖",value:"6617"}],[{label:"香港岛",value:"6701"},{label:"九龙",value:"6702"},{label:"新界",value:"6703"}],[{label:"澳门半岛",value:"6801"},{label:"氹仔岛",value:"6802"},{label:"路环岛",value:"6803"},{label:"路氹城",value:"6804"}]]},"67cd":function(l,e,a){var u=a("98e8");function v(l){this.genPoly=void 0,this.degree=l,this.degree&&this.initialize(this.degree)}v.prototype.initialize=function(l){this.degree=l,this.genPoly=u.generateECPolynomial(this.degree)},v.prototype.encode=function(l){if(!this.genPoly)throw new Error("Encoder not initialized");var e=new Uint8Array(l.length+this.degree);e.set(l);var a=u.mod(e,this.genPoly),v=this.degree-a.length;if(v>0){var b=new Uint8Array(this.degree);return b.set(a,v),b}return a},l.exports=v},"67d0":function(l,e){function a(){this.buffer=[],this.length=0}a.prototype={get:function(l){var e=Math.floor(l/8);return 1==(this.buffer[e]>>>7-l%8&1)},put:function(l,e){for(var a=0;a<e;a++)this.putBit(1==(l>>>e-a-1&1))},getLengthInBits:function(){return this.length},putBit:function(l){var e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),l&&(this.buffer[e]|=128>>>this.length%8),this.length++}},l.exports=a},7225:function(l,e,a){var u={single_source_shortest_paths:function(l,e,a){var v={},b={};b[e]=0;var t,r,n,o,i,s,f,c=u.PriorityQueue.make();for(c.push(e,0);!c.empty();)for(n in r=(t=c.pop()).value,o=t.cost,i=l[r]||{})i.hasOwnProperty(n)&&(s=o+i[n],f=b[n],(void 0===b[n]||f>s)&&(b[n]=s,c.push(n,s),v[n]=r));if(void 0!==a&&void 0===b[a]){var d=["Could not find a path from ",e," to ",a,"."].join("");throw new Error(d)}return v},extract_shortest_path_from_predecessor_list:function(l,e){for(var a=[],u=e;u;)a.push(u),l[u],u=l[u];return a.reverse(),a},find_path:function(l,e,a){var v=u.single_source_shortest_paths(l,e,a);return u.extract_shortest_path_from_predecessor_list(v,a)},PriorityQueue:{make:function(l){var e,a=u.PriorityQueue,v={};for(e in l=l||{},a)a.hasOwnProperty(e)&&(v[e]=a[e]);return v.queue=[],v.sorter=l.sorter||a.default_sorter,v},default_sorter:function(l,e){return l.cost-e.cost},push:function(l,e){var a={value:l,cost:e};this.queue.push(a),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return 0===this.queue.length}}};l.exports=u},"7a5b":function(l,e,a){var u=a("b2c6"),v=a("984a"),b=a("7cd6"),t=a("52d0"),r=a("d186"),n=u.getBCHDigit(7973);function o(l,a,u){for(var v=1;v<=40;v++)if(a<=e.getCapacity(v,u,l))return v}function i(l,e){return t.getCharCountIndicator(l,e)+4}function s(l,e){var a=0;return l.forEach((function(l){var u=i(l.mode,e);a+=u+l.getBitsLength()})),a}function f(l,a){for(var u=1;u<=40;u++)if(s(l,u)<=e.getCapacity(u,a,t.MIXED))return u}e.from=function(l,e){return r.isValid(l)?parseInt(l,10):e},e.getCapacity=function(l,e,a){if(!r.isValid(l))throw new Error("Invalid QR Code version");void 0===a&&(a=t.BYTE);var b=8*(u.getSymbolTotalCodewords(l)-v.getTotalCodewordsCount(l,e));if(a===t.MIXED)return b;var n=b-i(a,l);switch(a){case t.NUMERIC:return Math.floor(n/10*3);case t.ALPHANUMERIC:return Math.floor(n/11*2);case t.KANJI:return Math.floor(n/13);case t.BYTE:default:return Math.floor(n/8)}},e.getBestVersionForData=function(l,e){var a,u=b.from(e,b.M);if(Array.isArray(l)){if(l.length>1)return f(l,u);if(0===l.length)return 1;a=l[0]}else a=l;return o(a.mode,a.getLength(),u)},e.getEncodedBits=function(l){if(!r.isValid(l)||l<7)throw new Error("Invalid QR Code version");for(var e=l<<12;u.getBCHDigit(e)-n>=0;)e^=7973<<u.getBCHDigit(e)-n;return l<<12|e}},"7cd6":function(l,e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2},e.isValid=function(l){return l&&void 0!==l.bit&&l.bit>=0&&l.bit<4},e.from=function(l,a){if(e.isValid(l))return l;try{return function(l){if("string"!=typeof l)throw new Error("Param is not a string");switch(l.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+l)}}(l)}catch(l){return a}}},"81d7":function(l,e,a){var u=a("52d0");function v(l){this.mode=u.NUMERIC,this.data=l.toString()}v.getBitsLength=function(l){return 10*Math.floor(l/3)+(l%3?l%3*3+1:0)},v.prototype.getLength=function(){return this.data.length},v.prototype.getBitsLength=function(){return v.getBitsLength(this.data.length)},v.prototype.write=function(l){var e,a,u;for(e=0;e+3<=this.data.length;e+=3)a=this.data.substr(e,3),u=parseInt(a,10),l.put(u,10);var v=this.data.length-e;v>0&&(a=this.data.substr(e),u=parseInt(a,10),l.put(u,3*v+1))},l.exports=v},"95e9":function(l,e,a){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,e.default=[{label:"北京市",value:"11"},{label:"天津市",value:"12"},{label:"河北省",value:"13"},{label:"山西省",value:"14"},{label:"内蒙古自治区",value:"15"},{label:"辽宁省",value:"21"},{label:"吉林省",value:"22"},{label:"黑龙江省",value:"23"},{label:"上海市",value:"31"},{label:"江苏省",value:"32"},{label:"浙江省",value:"33"},{label:"安徽省",value:"34"},{label:"福建省",value:"35"},{label:"江西省",value:"36"},{label:"山东省",value:"37"},{label:"河南省",value:"41"},{label:"湖北省",value:"42"},{label:"湖南省",value:"43"},{label:"广东省",value:"44"},{label:"广西壮族自治区",value:"45"},{label:"海南省",value:"46"},{label:"重庆市",value:"50"},{label:"四川省",value:"51"},{label:"贵州省",value:"52"},{label:"云南省",value:"53"},{label:"西藏自治区",value:"54"},{label:"陕西省",value:"61"},{label:"甘肃省",value:"62"},{label:"青海省",value:"63"},{label:"宁夏回族自治区",value:"64"},{label:"新疆维吾尔自治区",value:"65"},{label:"台湾",value:"66"},{label:"香港",value:"67"},{label:"澳门",value:"68"}]},"984a":function(l,e,a){var u=a("7cd6"),v=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],b=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(l,e){switch(e){case u.L:return v[4*(l-1)+0];case u.M:return v[4*(l-1)+1];case u.Q:return v[4*(l-1)+2];case u.H:return v[4*(l-1)+3];default:return}},e.getTotalCodewordsCount=function(l,e){switch(e){case u.L:return b[4*(l-1)+0];case u.M:return b[4*(l-1)+1];case u.Q:return b[4*(l-1)+2];case u.H:return b[4*(l-1)+3];default:return}}},"98e8":function(l,e,a){var u=a("1a44");e.mul=function(l,e){for(var a=new Uint8Array(l.length+e.length-1),v=0;v<l.length;v++)for(var b=0;b<e.length;b++)a[v+b]^=u.mul(l[v],e[b]);return a},e.mod=function(l,e){for(var a=new Uint8Array(l);a.length-e.length>=0;){for(var v=a[0],b=0;b<e.length;b++)a[b]^=u.mul(e[b],v);for(var t=0;t<a.length&&0===a[t];)t++;a=a.slice(t)}return a},e.generateECPolynomial=function(l){for(var a=new Uint8Array([1]),v=0;v<l;v++)a=e.mul(a,new Uint8Array([1,u.exp(v)]));return a}},b2c6:function(l,e){var a,u=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(l){if(!l)throw new Error('"version" cannot be null or undefined');if(l<1||l>40)throw new Error('"version" should be in range from 1 to 40');return 4*l+17},e.getSymbolTotalCodewords=function(l){return u[l]},e.getBCHDigit=function(l){for(var e=0;0!==l;)e++,l>>>=1;return e},e.setToSJISFunction=function(l){if("function"!=typeof l)throw new Error('"toSJISFunc" is not a valid function.');a=l},e.isKanjiModeEnabled=function(){return void 0!==a},e.toSJIS=function(l){return a(l)}},b75e:function(l,e,a){var u=a("52d0"),v=a("b2c6");function b(l){this.mode=u.KANJI,this.data=l}b.getBitsLength=function(l){return 13*l},b.prototype.getLength=function(){return this.data.length},b.prototype.getBitsLength=function(){return b.getBitsLength(this.data.length)},b.prototype.write=function(l){var e;for(e=0;e<this.data.length;e++){var a=v.toSJIS(this.data[e]);if(a>=33088&&a<=40956)a-=33088;else{if(!(a>=57408&&a<=60351))throw new Error("Invalid SJIS character: "+this.data[e]+"\nMake sure your charset is UTF-8");a-=49472}a=192*(a>>>8&255)+(255&a),l.put(a,13)}},l.exports=b},c365:function(l,e,a){var u=a("b2c6"),v=u.getBCHDigit(1335);e.getEncodedBits=function(l,e){for(var a=l.bit<<3|e,b=a<<10;u.getBCHDigit(b)-v>=0;)b^=1335<<u.getBCHDigit(b)-v;return 21522^(a<<10|b)}},c3bb:function(l,e,a){l.exports=function(l){for(var e=[],a=l.length,u=0;u<a;u++){var v=l.charCodeAt(u);if(v>=55296&&v<=56319&&a>u+1){var b=l.charCodeAt(u+1);b>=56320&&b<=57343&&(v=1024*(v-55296)+b-56320+65536,u+=1)}v<128?e.push(v):v<2048?(e.push(v>>6|192),e.push(63&v|128)):v<55296||v>=57344&&v<65536?(e.push(v>>12|224),e.push(v>>6&63|128),e.push(63&v|128)):v>=65536&&v<=1114111?(e.push(v>>18|240),e.push(v>>12&63|128),e.push(v>>6&63|128),e.push(63&v|128)):e.push(239,191,189)}return new Uint8Array(e).buffer}},d186:function(l,e){e.isValid=function(l){return!isNaN(l)&&l>=1&&l<=40}},d2ba:function(l,e){function a(l){if(!l||l<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=l,this.data=new Uint8Array(l*l),this.reservedBit=new Uint8Array(l*l)}a.prototype.set=function(l,e,a,u){var v=l*this.size+e;this.data[v]=a,u&&(this.reservedBit[v]=!0)},a.prototype.get=function(l,e){return this.data[l*this.size+e]},a.prototype.xor=function(l,e,a){this.data[l*this.size+e]^=a},a.prototype.isReserved=function(l,e){return this.reservedBit[l*this.size+e]},l.exports=a},d4ac:function(l,e,a){var u=a("4e71"),v=a("ddd5f"),b=a("312a"),t=a("f697");function r(l,e,a,b,t){var r=[].slice.call(arguments,1),n=r.length,o="function"==typeof r[n-1];if(!o&&!u())throw new Error("Callback required as last argument");if(!o){if(n<1)throw new Error("Too few arguments provided");return 1===n?(a=e,e=b=void 0):2!==n||e.getContext||(b=a,a=e,e=void 0),new Promise((function(u,t){try{var r=v.create(a,b);u(l(r,e,b))}catch(l){t(l)}}))}if(n<2)throw new Error("Too few arguments provided");2===n?(t=a,a=e,e=b=void 0):3===n&&(e.getContext&&void 0===t?(t=b,b=void 0):(t=b,b=a,a=e,e=void 0));try{var i=v.create(a,b);t(null,l(i,e,b))}catch(l){t(l)}}e.create=v.create,e.toCanvas=r.bind(null,b.render),e.toDataURL=r.bind(null,b.renderToDataURL),e.toString=r.bind(null,(function(l,e,a){return t.render(l,a)}))},ddd5f:function(l,e,a){var u=a("b2c6"),v=a("7cd6"),b=a("67d0"),t=a("d2ba"),r=a("24c4"),n=a("ff50"),o=a("29d3"),i=a("984a"),s=a("67cd"),f=a("7a5b"),c=a("c365"),d=a("52d0"),h=a("3fe25");function g(l,e){for(var a=l.size,u=n.getPositions(e),v=0;v<u.length;v++)for(var b=u[v][0],t=u[v][1],r=-1;r<=7;r++)if(!(b+r<=-1||a<=b+r))for(var o=-1;o<=7;o++)t+o<=-1||a<=t+o||(r>=0&&r<=6&&(0===o||6===o)||o>=0&&o<=6&&(0===r||6===r)||r>=2&&r<=4&&o>=2&&o<=4?l.set(b+r,t+o,!0,!0):l.set(b+r,t+o,!1,!0))}function p(l,e){for(var a=r.getPositions(e),u=0;u<a.length;u++)for(var v=a[u][0],b=a[u][1],t=-2;t<=2;t++)for(var n=-2;n<=2;n++)-2===t||2===t||-2===n||2===n||0===t&&0===n?l.set(v+t,b+n,!0,!0):l.set(v+t,b+n,!1,!0)}function w(l,e,a){var u,v,b=l.size,t=c.getEncodedBits(e,a);for(u=0;u<15;u++)v=1==(t>>u&1),u<6?l.set(u,8,v,!0):u<8?l.set(u+1,8,v,!0):l.set(b-15+u,8,v,!0),u<8?l.set(8,b-u-1,v,!0):u<9?l.set(8,15-u-1+1,v,!0):l.set(8,15-u-1,v,!0);l.set(b-8,8,1,!0)}function m(l,e,a){var v=new b;a.forEach((function(e){v.put(e.mode.bit,4),v.put(e.getLength(),d.getCharCountIndicator(e.mode,l)),e.write(v)}));var t=8*(u.getSymbolTotalCodewords(l)-i.getTotalCodewordsCount(l,e));for(v.getLengthInBits()+4<=t&&v.put(0,4);v.getLengthInBits()%8!=0;)v.putBit(0);for(var r=(t-v.getLengthInBits())/8,n=0;n<r;n++)v.put(n%2?17:236,8);return function(l,e,a){for(var v=u.getSymbolTotalCodewords(e),b=v-i.getTotalCodewordsCount(e,a),t=i.getBlocksCount(e,a),r=t-v%t,n=Math.floor(v/t),o=Math.floor(b/t),f=o+1,c=n-o,d=new s(c),h=0,g=new Array(t),p=new Array(t),w=0,m=new Uint8Array(l.buffer),E=0;E<t;E++){var y=E<r?o:f;g[E]=m.slice(h,h+y),p[E]=d.encode(g[E]),h+=y,w=Math.max(w,y)}var A,C,B=new Uint8Array(v),M=0;for(A=0;A<w;A++)for(C=0;C<t;C++)A<g[C].length&&(B[M++]=g[C][A]);for(A=0;A<c;A++)for(C=0;C<t;C++)B[M++]=p[C][A];return B}(v,l,e)}function E(l,e,a,v){var b;if(Array.isArray(l))b=h.fromArray(l);else{if("string"!=typeof l)throw new Error("Invalid data");var r=e;if(!r){var n=h.rawSplit(l);r=f.getBestVersionForData(n,a)}b=h.fromString(l,r||40)}var i=f.getBestVersionForData(b,a);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(e){if(e<i)throw new Error("\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: "+i+".\n")}else e=i;var s=m(e,a,b),c=u.getSymbolSize(e),d=new t(c);return g(d,e),function(l){for(var e=l.size,a=8;a<e-8;a++){var u=a%2==0;l.set(a,6,u,!0),l.set(6,a,u,!0)}}(d),p(d,e),w(d,a,0),e>=7&&function(l,e){for(var a,u,v,b=l.size,t=f.getEncodedBits(e),r=0;r<18;r++)a=Math.floor(r/3),u=r%3+b-8-3,v=1==(t>>r&1),l.set(a,u,v,!0),l.set(u,a,v,!0)}(d,e),function(l,e){for(var a=l.size,u=-1,v=a-1,b=7,t=0,r=a-1;r>0;r-=2)for(6===r&&r--;;){for(var n=0;n<2;n++)if(!l.isReserved(v,r-n)){var o=!1;t<e.length&&(o=1==(e[t]>>>b&1)),l.set(v,r-n,o),-1===--b&&(t++,b=7)}if((v+=u)<0||a<=v){v-=u,u=-u;break}}}(d,s),isNaN(v)&&(v=o.getBestMask(d,w.bind(null,d,a))),o.applyMask(v,d),w(d,a,v),{modules:d,version:e,errorCorrectionLevel:a,maskPattern:v,segments:b}}e.create=function(l,e){if(void 0===l||""===l)throw new Error("No input text");var a,b,t=v.M;return void 0!==e&&(t=v.from(e.errorCorrectionLevel,v.M),a=f.from(e.version),b=o.from(e.maskPattern),e.toSJISFunc&&u.setToSJISFunction(e.toSJISFunc)),E(l,a,t,b)}},f697:function(l,e,a){var u=a("02c0");function v(l,e){var a=l.a/255,u=e+'="'+l.hex+'"';return a<1?u+" "+e+'-opacity="'+a.toFixed(2).slice(1)+'"':u}function b(l,e,a){var u=l+e;return void 0!==a&&(u+=" "+a),u}function t(l,e,a){for(var u="",v=0,t=!1,r=0,n=0;n<l.length;n++){var o=Math.floor(n%e),i=Math.floor(n/e);o||t||(t=!0),l[n]?(r++,n>0&&o>0&&l[n-1]||(u+=t?b("M",o+a,.5+i+a):b("m",v,0),v=0,t=!1),o+1<e&&l[n+1]||(u+=b("h",r),r=0)):v++}return u}e.render=function(l,e,a){var b=u.getOptions(e),r=l.modules.size,n=l.modules.data,o=r+2*b.margin,i=b.color.light.a?"<path "+v(b.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",s="<path "+v(b.color.dark,"stroke")+' d="'+t(n,r,b.margin)+'"/>',f='viewBox="0 0 '+o+" "+o+'"',c='<svg xmlns="http://www.w3.org/2000/svg" '+(b.width?'width="'+b.width+'" height="'+b.width+'" ':"")+f+' shape-rendering="crispEdges">'+i+s+"</svg>\n";return"function"==typeof a&&a(null,c),c}},ff50:function(l,e,a){var u=a("b2c6").getSymbolSize;e.getPositions=function(l){var e=u(l);return[[0,0],[e-7,0],[0,e-7]]}}}]);
},{isPage:false,isComponent:false,currentFile:'packageStore/common/vendor.js'});$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container flex-center flex-column data-v-633f4078'])
Z([3,'__e'])
Z([3,'location-box bor-line-F7F7F7 flex-row-plus flex-sp-between flex-items data-v-633f4078'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openShowRegion']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'__l'])
Z(z[1])
Z(z[1])
Z([3,'data-v-633f4078 vue-ref'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'cityChange']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showRegion']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'showRegionPicker'])
Z([3,'region'])
Z([[7],[3,'showRegion']])
Z([3,'f6a1fe46-1'])
Z([3,'addressTagBack-box data-v-633f4078'])
Z(z[1])
Z([3,'addressTag-box bor-line-F7F7F7 flex-row-plus flex-sp-between flex-items data-v-633f4078'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openShowTag']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[4])
Z(z[1])
Z(z[1])
Z(z[7])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'addressTagconfirm']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'showTag']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'showTagPicker'])
Z([[4],[[5],[[7],[3,'addressTagIndex']]]])
Z([3,'selector'])
Z([[6],[[7],[3,'$root']],[3,'a0']])
Z([[7],[3,'addressTagList']])
Z([3,'label'])
Z([[7],[3,'showTag']])
Z([3,'f6a1fe46-2'])
Z([3,'#C5AA7B'])
Z(z[4])
Z(z[1])
Z([3,'data-v-633f4078'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'ifDefault']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'#eee'])
Z([[7],[3,'ifDefault']])
Z([3,'f6a1fe46-3'])
Z([[2,'==='],[[7],[3,'type']],[1,'edit']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./packageStore/AddAddress/AddAddress.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var fE=_mz(z,'u-picker',['bind:__l',4,'bind:confirm',1,'bind:input',2,'class',3,'data-event-opts',4,'data-ref',5,'mode',6,'value',7,'vueId',8],[],e,s,gg)
_(oD,fE)
_(oB,oD)
var cF=_n('view')
_rz(z,cF,'class',13,e,s,gg)
var hG=_mz(z,'view',['bindtap',14,'class',1,'data-event-opts',2],[],e,s,gg)
var oH=_mz(z,'u-picker',['bind:__l',17,'bind:confirm',1,'bind:input',2,'class',3,'data-event-opts',4,'data-ref',5,'defaultSelector',6,'mode',7,'params',8,'range',9,'rangeKey',10,'value',11,'vueId',12],[],e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_mz(z,'u-switch',['activeColor',30,'bind:__l',1,'bind:input',2,'class',3,'data-event-opts',4,'inactiveColor',5,'value',6,'vueId',7],[],e,s,gg)
_(cF,cI)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,38,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/AddAddress/AddAddress.wxml'] = [$gwx0_XC_0, './packageStore/AddAddress/AddAddress.wxml'];else __wxAppCode__['packageStore/AddAddress/AddAddress.wxml'] = $gwx0_XC_0( './packageStore/AddAddress/AddAddress.wxml' );
	;__wxRoute = "packageStore/AddAddress/AddAddress";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/AddAddress/AddAddress.js";define("packageStore/AddAddress/AddAddress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/AddAddress/AddAddress"],{"23bd":function(t,e,r){r.r(e);var n=r("cd03"),a=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=a.a},"29cd":function(t,e,r){},a1d1:function(t,e,r){r.r(e);var n=r("a404"),a=r("23bd");for(var i in a)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return a[t]}))}(i);r("fe0a");var o=r("f0c5"),s=Object(o.a)(a.default,n.b,n.c,!1,null,"633f4078",null,!1,n.a,void 0);e.default=s.exports},a404:function(t,e,r){r.d(e,"b",(function(){return a})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={uSwitch:function(){return r.e("node-modules/uview-ui/components/u-switch/u-switch").then(r.bind(null,"89f2"))}},a=function(){var t=this,e=(t.$createElement,t._self._c,{});t.$mp.data=Object.assign({},{$root:{a0:e}})},i=[]},bd62:function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("a1d1"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},cd03:function(e,r,n){(function(e){function a(e){return(a="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),o=n("60a3"),s=n("b843");function c(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */c=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},o="function"==typeof Symbol?Symbol:{},s=o.iterator||"@@iterator",u=o.asyncIterator||"@@asyncIterator",d=o.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function f(t,e,r,n){var a=e&&e.prototype instanceof b?e:b,o=Object.create(a.prototype),s=new E(n||[]);return i(o,"_invoke",{value:O(t,r,s)}),o}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p="suspendedStart",v="executing",y="completed",g={};function b(){}function m(){}function w(){}var k={};l(k,s,(function(){return this}));var x=Object.getPrototypeOf,_=x&&x(x(P([])));_&&_!==r&&n.call(_,s)&&(k=_);var D=w.prototype=b.prototype=Object.create(k);function L(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function A(t,e){function r(i,o,s,c){var u=h(t[i],t,o);if("throw"!==u.type){var d=u.arg,l=d.value;return l&&"object"==a(l)&&n.call(l,"__await")?e.resolve(l.__await).then((function(t){r("next",t,s,c)}),(function(t){r("throw",t,s,c)})):e.resolve(l).then((function(t){d.value=t,s(d)}),(function(t){return r("throw",t,s,c)}))}c(u.arg)}var o;i(this,"_invoke",{value:function(t,n){function a(){return new e((function(e,a){r(t,n,e,a)}))}return o=o?o.then(a,a):a()}})}function O(e,r,n){var a=p;return function(i,o){if(a===v)throw new Error("Generator is already running");if(a===y){if("throw"===i)throw o;return{value:t,done:!0}}for(n.method=i,n.arg=o;;){var s=n.delegate;if(s){var c=T(s,n);if(c){if(c===g)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(a===p)throw a=y,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);a=v;var u=h(e,r,n);if("normal"===u.type){if(a=n.done?y:"suspendedYield",u.arg===g)continue;return{value:u.arg,done:n.done}}"throw"===u.type&&(a=y,n.method="throw",n.arg=u.arg)}}}function T(e,r){var n=r.method,a=e.iterator[n];if(a===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,T(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),g;var i=h(a,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,g;var o=i.arg;return o?o.done?(r[e.resultName]=o.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,g):o:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,g)}function j(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function S(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(j,this),this.reset(!0)}function P(e){if(e||""===e){var r=e[s];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,o=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return o.next=o}}throw new TypeError(a(e)+" is not iterable")}return m.prototype=w,i(D,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:m,configurable:!0}),m.displayName=l(w,d,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===m||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,l(t,d,"GeneratorFunction")),t.prototype=Object.create(D),t},e.awrap=function(t){return{__await:t}},L(A.prototype),l(A.prototype,u,(function(){return this})),e.AsyncIterator=A,e.async=function(t,r,n,a,i){void 0===i&&(i=Promise);var o=new A(f(t,r,n,a),i);return e.isGeneratorFunction(r)?o:o.next().then((function(t){return t.done?t.value:o.next()}))},L(D),l(D,d,"Generator"),l(D,s,(function(){return this})),l(D,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=P,E.prototype={constructor:E,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(S),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function a(n,a){return s.type="throw",s.arg=e,r.next=n,a&&(r.method="next",r.arg=t),!!a}for(var i=this.tryEntries.length-1;i>=0;--i){var o=this.tryEntries[i],s=o.completion;if("root"===o.tryLoc)return a("end");if(o.tryLoc<=this.prev){var c=n.call(o,"catchLoc"),u=n.call(o,"finallyLoc");if(c&&u){if(this.prev<o.catchLoc)return a(o.catchLoc,!0);if(this.prev<o.finallyLoc)return a(o.finallyLoc)}else if(c){if(this.prev<o.catchLoc)return a(o.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return a(o.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var a=this.tryEntries[r];if(a.tryLoc<=this.prev&&n.call(a,"finallyLoc")&&this.prev<a.finallyLoc){var i=a;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var o=i?i.completion:{};return o.type=t,o.arg=e,i?(this.method="next",this.next=i.finallyLoc,g):this.complete(o)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),g},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),S(r),g}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var a=n.arg;S(r)}return a}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:P(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),g}},e}function u(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,a,i,o,s=[],c=!0,u=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(s.push(n.value),s.length!==e);c=!0);}catch(t){u=!0,a=t}finally{try{if(!c&&null!=r.return&&(o=r.return(),Object(o)!==o))return}finally{if(u)throw a}}return s}}(t,e)||function(t,e){if(t){if("string"==typeof t)return d(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?d(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function l(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,h(n.key),n)}}function h(t){var e=function(t,e){if("object"!=a(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=a(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==a(e)?e:String(e)}function p(t,e,r){return e=v(e),function(t,e){if(e&&("object"===a(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],v(t).constructor):e.apply(t,r))}function v(t){return(v=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function y(t,e){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var g=function(t){function r(){var t;return l(this,r),(t=p(this,r,arguments)).type="add",t.locationShowFalg=!1,t.provinceName="",t.cityName="",t.districtName="",t.addressTagList=[{id:"1",label:"家"},{id:"2",label:"公司"},{id:"3",label:"学校"}],t.tag="",t.ifDefault=!1,t.id="",t.ordertype=0,t.editAddress={},t.addressTagIndex=0,t.addressData={username:"",phone:"",address:"",ssqText:"",defaultRegion:[],province:"",city:"",area:"",id:0},t.showRegion=!1,t.showTag=!1,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&y(t,e)}(r,t),function(t,e,r){e&&f(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"onLoad",value:function(t){var e=t.type,r=void 0===e?0:e,n=t.ordertype,a=void 0===n?0:n,i=t.receiveId,o=void 0===i?0:i;this.type=r,1==a&&(this.ordertype=1),this.id=o,this.init()}},{key:"init",value:function(){return(0,i.__awaiter)(this,void 0,void 0,c().mark((function t(){var r,n,a,i,o;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("edit"!==this.type){t.next=24;break}return e.showLoading({mask:!0,title:"请稍后..."}),t.next=4,(0,s.getAddressInfoById)({receiveId:this.id});case 4:if(r=t.sent,n=u(r,2),a=n[0],i=n[1],e.hideLoading(),!a){t.next=11;break}return t.abrupt("return");case 11:for(this.editAddress=i,this.addressData.username=this.editAddress.receiveName,this.addressData.phone=this.editAddress.receivePhone,this.addressData.ssqText=this.editAddress.receiveAdress,this.addressData.address=this.editAddress.address,this.tag=this.editAddress.label,o=0;o<this.addressTagList.length;o++)this.addressTagList[o].label===this.tag&&(this.addressTagIndex=o);this.ifDefault=1==this.editAddress.ifDefault,this.addressData.defaultRegion=this.addressData.ssqText.split("-"),this.addressData.province=this.addressData.defaultRegion[0],this.addressData.city=this.addressData.defaultRegion[1],this.addressData.area=this.addressData.defaultRegion[2],this.addressData.id=this.editAddress.receiveId;case 24:""!=this.editAddress&&e.removeStorageSync("editAddress");case 25:case"end":return t.stop()}}),t,this)})))}},{key:"cityChange",value:function(t){this.addressData.ssqText="".concat(t.province.label,"-").concat(t.city.label,"-").concat(t.area.label),this.addressData.province=t.province.label,this.addressData.city=t.city.label,this.addressData.area=t.area.label}},{key:"locationConfirm",value:function(t){this.provinceName=t[0].label,this.cityName=t[1].label,this.districtName=t[2].label}},{key:"addressTagconfirm",value:function(t){this.tag=this.addressTagList[t].label}},{key:"save",value:function(){"add"===this.type?this.addAddressClick():this.saveAddressClick()}},{key:"check",value:function(){var t=!0;return this.addressData.username?this.addressData.phone?/^[1][3-9][0-9]{9}$/.test(this.addressData.phone)?this.addressData.province&&this.addressData.city?this.addressData.address||(e.showToast({title:"请输入详细地址！",duration:2e3,icon:"none"}),t=!1):(e.showToast({title:"所在地不能为空！",duration:2e3,icon:"none"}),t=!1):(e.showToast({title:"请输入正确的手机号！",duration:2e3,icon:"none"}),t=!1):(e.showToast({title:"请输入手机号！",duration:2e3,icon:"none"}),t=!1):(e.showToast({title:"请输入收货人！",duration:2e3,icon:"none"}),t=!1),t}},{key:"saveAddressClick",value:function(){return(0,i.__awaiter)(this,void 0,void 0,c().mark((function t(){var r,n,a;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!this.check()){t.next=13;break}return e.showLoading({mask:!0,title:"请稍后..."}),t.next=4,(0,s.updateAddress)({receiveId:this.id,receiveName:this.addressData.username,receivePhone:this.addressData.phone,receiveAdress:this.addressData.ssqText,address:this.addressData.address,label:this.tag,ifDefault:this.ifDefault?1:0});case 4:if(r=t.sent,n=u(r,1),a=n[0],e.hideLoading(),!a){t.next=11;break}return e.showToast({title:"更新地址失败",duration:2e3,icon:"none"}),t.abrupt("return");case 11:e.navigateBack({delta:1}),e.removeStorageSync("editAddress");case 13:case"end":return t.stop()}}),t,this)})))}},{key:"addAddressClick",value:function(){return(0,i.__awaiter)(this,void 0,void 0,c().mark((function t(){var r,n,a,i;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!this.check()){t.next=13;break}return e.showLoading({mask:!0,title:"请稍后..."}),t.next=4,(0,s.saveAddress)({receiveName:this.addressData.username,receivePhone:this.addressData.phone,receiveAdress:this.addressData.ssqText,address:this.addressData.address,label:this.tag,ifDefault:this.ifDefault?1:0});case 4:if(r=t.sent,n=u(r,2),a=n[0],i=n[1],e.hideLoading(),!a){t.next=12;break}return e.showToast({title:"保存地址失败",duration:2e3,icon:"none"}),t.abrupt("return");case 12:1==this.ordertype?(e.setStorageSync("receiveItem",i),e.navigateBack({delta:2})):e.navigateBack({delta:1});case 13:case"end":return t.stop()}}),t,this)})))}},{key:"delAddress",value:function(){var t=this;e.showModal({title:"温馨提示",content:"是否删除此地址？",confirmText:"确定",cancelText:"取消",success:function(e){e.confirm&&t.delete()}})}},{key:"delete",value:function(){return(0,i.__awaiter)(this,void 0,void 0,c().mark((function t(){var r;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,s.deleteAddress)({receiveId:this.id});case 2:if(r=t.sent,!u(r,1)[0]){t.next=8;break}return e.showToast({mask:!0,title:"删除失败"}),t.abrupt("return");case 8:e.navigateBack({delta:1});case 9:case"end":return t.stop()}}),t,this)})))}},{key:"openShowRegion",value:function(){this.showRegion=!0}},{key:"openShowTag",value:function(){this.showTag=!0}}]),r}(o.Vue);g=(0,i.__decorate)([(0,o.Component)({components:{UPicker:function(){Promise.all([n.e("packageStore/common/vendor"),n.e("packageStore/AddAddress/components/UPicker")]).then(function(){return resolve(n("0adf"))}.bind(null,n)).catch(n.oe)}}})],g),r.default=g}).call(this,n("543d").default)},fe0a:function(t,e,r){var n=r("29cd");r.n(n).a}},[["bd62","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/AddAddress/AddAddress.js'});require("packageStore/AddAddress/AddAddress.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z([3,'data-v-fb307cf6'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'close']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'value']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'auto'])
Z([[7],[3,'maskCloseAble']])
Z([3,'bottom'])
Z([1,false])
Z([[7],[3,'safeAreaInsetBottom']])
Z([[7],[3,'value']])
Z([3,'5f6d5a26-1'])
Z([[4],[[5],[1,'default']]])
Z([[7],[3,'uZIndex']])
Z([3,'u-picker-body data-v-fb307cf6'])
Z([[2,'=='],[[7],[3,'mode']],[1,'region']])
Z(z[1])
Z(z[1])
Z(z[1])
Z([3,'u-picker-view data-v-fb307cf6'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'pickstart']],[[4],[[5],[[4],[[5],[[5],[1,'pickstart']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'pickend']],[[4],[[5],[[4],[[5],[[5],[1,'pickend']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'valueArr']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'province']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'city']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'area']]])
Z([[2,'=='],[[7],[3,'mode']],[1,'time']])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'year']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'years']])
Z(z[33])
Z([[7],[3,'showTimeTag']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'month']]])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[33])
Z(z[37])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'day']]])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[33])
Z(z[37])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'hour']]])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[33])
Z(z[37])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'minute']]])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z(z[33])
Z(z[37])
Z([[2,'&&'],[[2,'!'],[[7],[3,'reset']]],[[6],[[7],[3,'params']],[3,'second']]])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l4']])
Z(z[33])
Z(z[37])
Z([[2,'=='],[[7],[3,'mode']],[1,'selector']])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[2,'!'],[[7],[3,'reset']]])
Z([[2,'=='],[[7],[3,'mode']],[1,'multiSelector']])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[33])
Z(z[34])
Z([[6],[[7],[3,'$root']],[3,'l7']])
Z(z[33])
Z(z[75])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./packageStore/AddAddress/components/UPicker.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var lK=_mz(z,'u-popup',['bind:__l',0,'bind:close',1,'bind:input',1,'class',2,'data-event-opts',3,'length',4,'maskCloseAble',5,'mode',6,'popup',7,'safeAreaInsetBottom',8,'value',9,'vueId',10,'vueSlots',11,'zIndex',12],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',14,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'picker-view',['bindchange',16,'bindpickend',1,'bindpickstart',2,'class',3,'data-event-opts',4,'value',5],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,22,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,23,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,24,e,s,gg)){xQ.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,eN)
}
else{tM.wxVkey=2
var oR=_v()
_(tM,oR)
if(_oz(z,25,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'picker-view',['bindchange',26,'bindpickend',1,'bindpickstart',2,'class',3,'data-event-opts',4,'value',5],[],e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,32,e,s,gg)){cT.wxVkey=1
var aZ=_v()
_(cT,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,37,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,35,t1,e,s,gg,aZ,'item','index','index')
}
var hU=_v()
_(fS,hU)
if(_oz(z,38,e,s,gg)){hU.wxVkey=1
var f7=_v()
_(hU,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
if(_oz(z,43,o0,h9,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
return cAB
}
f7.wxXCkey=2
_2z(z,41,c8,e,s,gg,f7,'item','index','index')
}
var oV=_v()
_(fS,oV)
if(_oz(z,44,e,s,gg)){oV.wxVkey=1
var aDB=_v()
_(oV,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,49,bGB,eFB,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
return oHB
}
aDB.wxXCkey=2
_2z(z,47,tEB,e,s,gg,aDB,'item','index','index')
}
var cW=_v()
_(fS,cW)
if(_oz(z,50,e,s,gg)){cW.wxVkey=1
var fKB=_v()
_(cW,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
if(_oz(z,55,oNB,hMB,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
return cOB
}
fKB.wxXCkey=2
_2z(z,53,cLB,e,s,gg,fKB,'item','index','index')
}
var oX=_v()
_(fS,oX)
if(_oz(z,56,e,s,gg)){oX.wxVkey=1
var aRB=_v()
_(oX,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_v()
_(oVB,oXB)
if(_oz(z,61,bUB,eTB,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
return oVB
}
aRB.wxXCkey=2
_2z(z,59,tSB,e,s,gg,aRB,'item','index','index')
}
var lY=_v()
_(fS,lY)
if(_oz(z,62,e,s,gg)){lY.wxVkey=1
var fYB=_v()
_(lY,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_v()
_(c3B,l5B)
if(_oz(z,67,o2B,h1B,gg)){l5B.wxVkey=1
}
l5B.wxXCkey=1
return c3B
}
fYB.wxXCkey=2
_2z(z,65,cZB,e,s,gg,fYB,'item','index','index')
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(oR,fS)
}
else{oR.wxVkey=2
var a6B=_v()
_(oR,a6B)
if(_oz(z,68,e,s,gg)){a6B.wxVkey=1
var t7B=_mz(z,'picker-view',['bindchange',69,'bindpickend',1,'bindpickstart',2,'class',3,'data-event-opts',4,'value',5],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,75,e,s,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
_(a6B,t7B)
}
else{a6B.wxVkey=2
var b9B=_v()
_(a6B,b9B)
if(_oz(z,76,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'picker-view',['bindchange',77,'bindpickend',1,'bindpickstart',2,'class',3,'data-event-opts',4,'value',5],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_v()
_(hEC,cGC)
if(_oz(z,87,cDC,fCC,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
return hEC
}
xAC.wxXCkey=2
_2z(z,85,oBC,e,s,gg,xAC,'item','index','index')
_(b9B,o0B)
}
b9B.wxXCkey=1
}
a6B.wxXCkey=1
}
oR.wxXCkey=1
}
tM.wxXCkey=1
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/AddAddress/components/UPicker.wxml'] = [$gwx0_XC_1, './packageStore/AddAddress/components/UPicker.wxml'];else __wxAppCode__['packageStore/AddAddress/components/UPicker.wxml'] = $gwx0_XC_1( './packageStore/AddAddress/components/UPicker.wxml' );
	;__wxRoute = "packageStore/AddAddress/components/UPicker";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/AddAddress/components/UPicker.js";define("packageStore/AddAddress/components/UPicker.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/AddAddress/components/UPicker"],{"0adf":function(t,e,i){i.r(e);var r=i("d55f"),s=i("be5a");for(var a in s)["default"].indexOf(a)<0&&function(t){i.d(e,t,(function(){return s[t]}))}(a);i("824d");var n=i("f0c5"),o=Object(n.a)(s.default,r.b,r.c,!1,null,"fb307cf6",null,!1,r.a,void 0);e.default=o.exports},"2b54":function(t,e,i){},"824d":function(t,e,i){var r=i("2b54");i.n(r).a},be5a:function(t,e,i){i.r(e);var r=i("e1e6"),s=i.n(r);for(var a in r)["default"].indexOf(a)<0&&function(t){i.d(e,t,(function(){return r[t]}))}(a);e.default=s.a},d55f:function(t,e,i){i.d(e,"b",(function(){return s})),i.d(e,"c",(function(){return a})),i.d(e,"a",(function(){return r}));var r={uPopup:function(){return i.e("node-modules/uview-ui/components/u-popup/u-popup").then(i.bind(null,"df25"))}},s=function(){var t=this,e=(t.$createElement,t._self._c,"region"!=t.mode&&"time"==t.mode&&!t.reset&&t.params.month?t.__map(t.months,(function(e,i){return{$orig:t.__get_orig(e),m0:t.formatNumber(e)}})):null),i="region"!=t.mode&&"time"==t.mode&&!t.reset&&t.params.day?t.__map(t.days,(function(e,i){return{$orig:t.__get_orig(e),m1:t.formatNumber(e)}})):null,r="region"!=t.mode&&"time"==t.mode&&!t.reset&&t.params.hour?t.__map(t.hours,(function(e,i){return{$orig:t.__get_orig(e),m2:t.formatNumber(e)}})):null,s="region"!=t.mode&&"time"==t.mode&&!t.reset&&t.params.minute?t.__map(t.minutes,(function(e,i){return{$orig:t.__get_orig(e),m3:t.formatNumber(e)}})):null,a="region"!=t.mode&&"time"==t.mode&&!t.reset&&t.params.second?t.__map(t.seconds,(function(e,i){return{$orig:t.__get_orig(e),m4:t.formatNumber(e)}})):null,n="region"==t.mode||"time"==t.mode||"selector"!=t.mode||t.reset?null:t.__map(t.range,(function(e,i){return{$orig:t.__get_orig(e),m5:t.getItemValue(e,"selector")}})),o="region"!=t.mode&&"time"!=t.mode&&"selector"!=t.mode&&"multiSelector"==t.mode?t.__map(t.range,(function(e,i){return{$orig:t.__get_orig(e),l6:t.reset?null:t.__map(e,(function(e,i){return{$orig:t.__get_orig(e),m6:t.getItemValue(e,"multiSelector")}}))}})):null;t.$mp.data=Object.assign({},{$root:{l0:e,l1:i,l2:r,l3:s,l4:a,l5:n,l7:o}})},a=[]},e1e6:function(e,i,r){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var s=o(r("95e9")),a=o(r("61f1")),n=o(r("22bb"));function o(t){return t&&t.__esModule?t:{default:t}}function u(t,e){(null==e||e>t.length)&&(e=t.length);for(var i=0,r=new Array(e);i<e;i++)r[i]=t[i];return r}function h(e){return(h="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}i.default={name:"u-picker",props:{params:{type:Object,default:function(){return{year:!0,month:!0,day:!0,hour:!1,minute:!1,second:!1,province:!0,city:!0,area:!0,timestamp:!0}}},range:{type:Array,default:function(){return[]}},defaultSelector:{type:Array,default:function(){return[0]}},rangeKey:{type:String,default:""},mode:{type:String,default:"time"},startYear:{type:[String,Number],default:1950},endYear:{type:[String,Number],default:2050},cancelColor:{type:String,default:"#606266"},confirmColor:{type:String,default:"#2979ff"},defaultTime:{type:String,default:""},defaultRegion:{type:Array,default:function(){return[]}},showTimeTag:{type:Boolean,default:!0},areaCode:{type:Array,default:function(){return[]}},safeAreaInsetBottom:{type:Boolean,default:!1},maskCloseAble:{type:Boolean,default:!0},value:{type:Boolean,default:!1},zIndex:{type:[String,Number],default:0},title:{type:String,default:""},cancelText:{type:String,default:"取消"},confirmText:{type:String,default:"确认"}},data:function(){return{years:[],months:[],days:[],hours:[],minutes:[],seconds:[],year:0,month:0,day:0,hour:0,minute:0,second:0,reset:!1,startDate:"",endDate:"",valueArr:[],provinces:s.default,citys:a.default[0],areas:n.default[0][0],province:0,city:0,area:0,moving:!1}},mounted:function(){this.init()},computed:{propsChange:function(){return"".concat(this.mode,"-").concat(this.defaultTime,"-").concat(this.startYear,"-").concat(this.endYear,"-").concat(this.defaultRegion,"-").concat(this.areaCode)},regionChange:function(){return"".concat(this.province,"-").concat(this.city)},yearAndMonth:function(){return"".concat(this.year,"-").concat(this.month)},uZIndex:function(){return this.zIndex?this.zIndex:this.$u.zIndex.popup}},watch:{propsChange:function(){var t=this;setTimeout((function(){return t.init()}),10)},regionChange:function(t){this.citys=a.default[this.province],this.areas=n.default[this.province][this.city]},yearAndMonth:function(t){this.params.year&&this.setDays()},value:function(t){var e=this;t&&setTimeout((function(){return e.init()}),10)}},methods:{pickstart:function(){this.moving=!0},pickend:function(){this.moving=!1},getItemValue:function(t,e){if(this.mode==e)return"object"==h(t)?t[this.rangeKey]:t},formatNumber:function(t){return+t<10?"0"+t:String(t)},generateArray:function(t,e){return t=Number(t),e=(e=Number(e))>t?e:t,function(t){return function(t){if(Array.isArray(t))return u(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return u(t,e);var i=Object.prototype.toString.call(t).slice(8,-1);return"Object"===i&&t.constructor&&(i=t.constructor.name),"Map"===i||"Set"===i?Array.from(t):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?u(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}(Array(e+1).keys()).slice(t)},getIndex:function(t,e){var i=t.indexOf(e);return~i?i:0},initTimeValue:function(){var t=this.defaultTime.replace(/\-/g,"/"),e=null;e=(t=t&&-1==t.indexOf("/")?"2020/01/01 ".concat(t):t)?new Date(t):new Date,this.year=e.getFullYear(),this.month=Number(e.getMonth())+1,this.day=e.getDate(),this.hour=e.getHours(),this.minute=e.getMinutes(),this.second=e.getSeconds()},init:function(){this.valueArr=[],this.reset=!1,"time"==this.mode?(this.initTimeValue(),this.params.year&&(this.valueArr.push(0),this.setYears()),this.params.month&&(this.valueArr.push(0),this.setMonths()),this.params.day&&(this.valueArr.push(0),this.setDays()),this.params.hour&&(this.valueArr.push(0),this.setHours()),this.params.minute&&(this.valueArr.push(0),this.setMinutes()),this.params.second&&(this.valueArr.push(0),this.setSeconds())):"region"==this.mode?(this.params&&this.params.province&&(this.valueArr.push(0),this.setProvinces()),this.params&&this.params.city&&(this.valueArr.push(0),this.setCitys()),this.params&&this.params.area&&(this.valueArr.push(0),this.setAreas())):"selector"==this.mode?this.valueArr=this.defaultSelector:"multiSelector"==this.mode&&(this.valueArr=this.defaultSelector,this.multiSelectorValue=this.defaultSelector),this.$forceUpdate()},setYears:function(){this.years=this.generateArray(this.startYear,this.endYear),this.valueArr.splice(this.valueArr.length-1,1,this.getIndex(this.years,this.year))},setMonths:function(){this.months=this.generateArray(1,12),this.valueArr.splice(this.valueArr.length-1,1,this.getIndex(this.months,this.month))},setDays:function(){var t,e=new Date(this.year,this.month,0).getDate();this.days=this.generateArray(1,e),t=this.params.year&&this.params.month?2:this.params.month||this.params.year?1:0,this.day>this.days.length&&(this.day=this.days.length),this.valueArr.splice(t,1,this.getIndex(this.days,this.day))},setHours:function(){this.hours=this.generateArray(0,23),this.valueArr.splice(this.valueArr.length-1,1,this.getIndex(this.hours,this.hour))},setMinutes:function(){this.minutes=this.generateArray(0,59),this.valueArr.splice(this.valueArr.length-1,1,this.getIndex(this.minutes,this.minute))},setSeconds:function(){this.seconds=this.generateArray(0,59),this.valueArr.splice(this.valueArr.length-1,1,this.getIndex(this.seconds,this.second))},setProvinces:function(){if(this.params.province){var t="",e=!1;this.areaCode.length?(t=this.areaCode[0],e=!0):t=this.defaultRegion.length?this.defaultRegion[0]:0,s.default.map((function(i,r){(e?i.value==t:i.label==t)&&(t=r)})),this.province=t,this.provinces=s.default,this.valueArr.splice(0,1,this.province)}},setCitys:function(){if(this.params.city){var t="",e=!1;this.areaCode.length?(t=this.areaCode[1],e=!0):t=this.defaultRegion.length?this.defaultRegion[1]:0,a.default[this.province].map((function(i,r){(e?i.value==t:i.label==t)&&(t=r)})),this.city=t,this.citys=a.default[this.province],this.valueArr.splice(1,1,this.city)}},setAreas:function(){if(this.params.area){var t="",e=!1;this.areaCode.length?(t=this.areaCode[2],e=!0):t=this.defaultRegion.length?this.defaultRegion[2]:0,n.default[this.province][this.city].map((function(i,r){(e?i.value==t:i.label==t)&&(t=r)})),this.area=t,this.areas=n.default[this.province][this.city],this.valueArr.splice(2,1,this.area)}},close:function(){this.$emit("input",!1)},change:function(t){this.valueArr=t.detail.value;var e=0;if("time"==this.mode)this.params.year&&(this.year=this.years[this.valueArr[e++]]),this.params.month&&(this.month=this.months[this.valueArr[e++]]),this.params.day&&(this.day=this.days[this.valueArr[e++]]),this.params.hour&&(this.hour=this.hours[this.valueArr[e++]]),this.params.minute&&(this.minute=this.minutes[this.valueArr[e++]]),this.params.second&&(this.second=this.seconds[this.valueArr[e++]]);else if("region"==this.mode)this.params.province&&(this.province=this.valueArr[e++]),this.params.city&&(this.city=this.valueArr[e++]),this.params.area&&(this.area=this.valueArr[e++]);else if("multiSelector"==this.mode){var i=null;this.defaultSelector.map((function(e,r){e!=t.detail.value[r]&&(i=r)})),null!=i&&this.$emit("columnchange",{column:i,index:t.detail.value[i]})}},getResult:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;if(!this.moving){var e={};"time"==this.mode?(this.params.year&&(e.year=this.formatNumber(this.year||0)),this.params.month&&(e.month=this.formatNumber(this.month||0)),this.params.day&&(e.day=this.formatNumber(this.day||0)),this.params.hour&&(e.hour=this.formatNumber(this.hour||0)),this.params.minute&&(e.minute=this.formatNumber(this.minute||0)),this.params.second&&(e.second=this.formatNumber(this.second||0)),this.params.timestamp&&(e.timestamp=this.getTimestamp())):"region"==this.mode?(this.params.province&&(e.province=s.default[this.province]),this.params.city&&(e.city=a.default[this.province][this.city]),this.params.area&&(e.area=n.default[this.province][this.city][this.area])):("selector"==this.mode||"multiSelector"==this.mode)&&(e=this.valueArr),t&&this.$emit(t,e),this.close()}},getTimestamp:function(){var t=this.year+"/"+this.month+"/"+this.day+" "+this.hour+":"+this.minute+":"+this.second;return new Date(t).getTime()/1e3}}}}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/AddAddress/components/UPicker-create-component",{"packageStore/AddAddress/components/UPicker-create-component":function(t,e,i){i("543d").createComponent(i("0adf"))}},[["packageStore/AddAddress/components/UPicker-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/AddAddress/components/UPicker.js'});require("packageStore/AddAddress/components/UPicker.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container data-v-781cc7a8'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'addresListlist']])
Z(z[2])
Z([3,'__e'])
Z([3,'address-detail data-v-781cc7a8'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemTap']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'addresListlist']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'defaultAD-box data-v-781cc7a8'])
Z([[6],[[7],[3,'item']],[3,'defult']])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'label']],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./packageStore/AddressList/AddressList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,1,e,s,gg)){aJC.wxVkey=1
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2],[],oNC,bMC,gg)
var cRC=_n('view')
_rz(z,cRC,'class',9,oNC,bMC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,10,oNC,bMC,gg)){hSC.wxVkey=1
}
else{hSC.wxVkey=2
var oTC=_v()
_(hSC,oTC)
if(_oz(z,11,oNC,bMC,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
}
hSC.wxXCkey=1
_(fQC,cRC)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=2
_2z(z,4,eLC,e,s,gg,tKC,'item','index','index')
}
else{aJC.wxVkey=2
}
aJC.wxXCkey=1
_(r,lIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/AddressList/AddressList.wxml'] = [$gwx0_XC_2, './packageStore/AddressList/AddressList.wxml'];else __wxAppCode__['packageStore/AddressList/AddressList.wxml'] = $gwx0_XC_2( './packageStore/AddressList/AddressList.wxml' );
	;__wxRoute = "packageStore/AddressList/AddressList";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/AddressList/AddressList.js";define("packageStore/AddressList/AddressList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/AddressList/AddressList"],{"22c2":function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("d0e0"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},aaee:function(t,e,r){r.d(e,"b",(function(){return n})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.addresListlist.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},o=[]},d0e0:function(t,e,r){r.r(e);var n=r("aaee"),o=r("ef6d");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("d19c");var a=r("f0c5"),c=Object(a.a)(o.default,n.b,n.c,!1,null,"781cc7a8",null,!1,n.a,void 0);e.default=c.exports},d179:function(t,e,r){},d19c:function(t,e,r){var n=r("d179");r.n(n).a},ee0b:function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=n("60a3"),c=n("4bb5"),u=n("b843"),s=n("780d"),f=n("a5be");function l(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,i,a,c=[],u=!0,s=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;u=!1}else for(;!(u=(n=i.call(r)).done)&&(c.push(n.value),c.length!==e);u=!0);}catch(t){s=!0,o=t}finally{try{if(!u&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(s)throw o}}return c}}(t,e)||function(t,e){if(t){if("string"==typeof t)return d(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?d(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function h(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */h=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",s=a.toStringTag||"@@toStringTag";function f(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{f({},"")}catch(t){f=function(t,e,r){return t[e]=r}}function l(t,e,r,n){var o=e&&e.prototype instanceof b?e:b,a=Object.create(o.prototype),c=new T(n||[]);return i(a,"_invoke",{value:S(t,r,c)}),a}function d(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=l;var p="suspendedStart",y="executing",v="completed",g={};function b(){}function m(){}function w(){}var _={};f(_,c,(function(){return this}));var L=Object.getPrototypeOf,x=L&&L(L(I([])));x&&x!==r&&n.call(x,c)&&(_=x);var O=w.prototype=b.prototype=Object.create(_);function k(t){["next","throw","return"].forEach((function(e){f(t,e,(function(t){return this._invoke(e,t)}))}))}function j(t,e){function r(i,a,c,u){var s=d(t[i],t,a);if("throw"!==s.type){var f=s.arg,l=f.value;return l&&"object"==o(l)&&n.call(l,"__await")?e.resolve(l.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(l).then((function(t){f.value=t,c(f)}),(function(t){return r("throw",t,c,u)}))}u(s.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function S(e,r,n){var o=p;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var c=n.delegate;if(c){var u=E(c,n);if(u){if(u===g)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===p)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var s=d(e,r,n);if("normal"===s.type){if(o=n.done?v:"suspendedYield",s.arg===g)continue;return{value:s.arg,done:n.done}}"throw"===s.type&&(o=v,n.method="throw",n.arg=s.arg)}}}function E(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,E(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),g;var i=d(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,g;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,g):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,g)}function A(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function P(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function T(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(A,this),this.reset(!0)}function I(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return m.prototype=w,i(O,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:m,configurable:!0}),m.displayName=f(w,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===m||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,f(t,s,"GeneratorFunction")),t.prototype=Object.create(O),t},e.awrap=function(t){return{__await:t}},k(j.prototype),f(j.prototype,u,(function(){return this})),e.AsyncIterator=j,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new j(l(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},k(O),f(O,s,"Generator"),f(O,c,(function(){return this})),f(O,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=I,T.prototype={constructor:T,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(P),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),s=n.call(a,"finallyLoc");if(u&&s){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,g):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),g},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),P(r),g}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;P(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:I(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),g}},e}function p(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function y(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,v(n.key),n)}}function v(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function g(t,e,r){return e=b(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],b(t).constructor):e.apply(t,r))}function b(t){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function m(t,e){return(m=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var w=(0,c.namespace)("auth"),_=function(t){function r(){var t;return p(this,r),(t=g(this,r,arguments)).addresList=[],t.addresListlist=[],t.page=1,t.pageSize=20,t.ordertype=0,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&m(t,e)}(r,t),function(t,e,r){e&&y(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"onLoad",value:function(t){this.ordertype=t.ordertype}},{key:"onShow",value:function(){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function t(){var e;return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.addresListlist=[],this.page=1,this.userInfo.shopToken){t.next=10;break}return t.next=5,(0,s.js_getToken)();case 5:if(!(e=t.sent)){t.next=10;break}return this.updateUserInfo({authToken:e,status:"T"}),t.next=10,this.exchangeToken();case 10:return t.next=12,this.getAddressData();case 12:case"end":return t.stop()}}),t,this)})))}},{key:"addAddressClick",value:function(){e.navigateTo({url:"/packageStore/AddAddress/AddAddress?type=add&ordertype=".concat(this.ordertype)})}},{key:"getAddressData",value:function(){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function t(){var r,n,o,i,a;return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({mask:!0,title:"加载中..."}),t.next=3,(0,u.getAddress)({page:this.page,pageSize:this.pageSize});case 3:if(r=t.sent,n=l(r,2),o=n[0],i=n[1],!o){t.next=10;break}return e.hideLoading(),t.abrupt("return");case 10:for(this.addresList=i,a=0;a<i.list.length;a++)this.addresList.list[a].username1=this.addresList.list[a].receiveName.slice(0,1);this.addresListlist=this.addresListlist.concat(i.list),this.addresListlist.forEach((function(t){t.receivePhone=(0,f.hidden)(t.receivePhone,3,4)})),e.hideLoading();case 15:case"end":return t.stop()}}),t,this)})))}},{key:"editAdress",value:function(t,r){e.setStorageSync("editAddress",JSON.stringify(this.addresList.list[t])),e.navigateTo({url:"/packageStore/AddAddress/AddAddress?type=edit&ordertype=".concat(this.ordertype,"&receiveId=").concat(r.receiveId)})}},{key:"itemTap",value:function(t){e.setStorageSync("receiveItem",t),this.ordertype&&e.navigateBack({delta:1})}}]),r}(a.Vue);(0,i.__decorate)([w.State("authToken")],_.prototype,"authToken",void 0),(0,i.__decorate)([w.State("userInfo")],_.prototype,"userInfo",void 0),(0,i.__decorate)([w.Mutation("updateUserInfo")],_.prototype,"updateUserInfo",void 0),(0,i.__decorate)([w.Action("exchangeToken")],_.prototype,"exchangeToken",void 0),_=(0,i.__decorate)([a.Component],_),r.default=_}).call(this,n("543d").default)},ef6d:function(t,e,r){r.r(e);var n=r("ee0b"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a}},[["22c2","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/AddressList/AddressList.js'});require("packageStore/AddressList/AddressList.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-1e4d6331'])
Z([[7],[3,'isAndroid']])
Z([3,'__l'])
Z([3,'data-v-1e4d6331 vue-ref'])
Z([3,'AndroidUpload'])
Z([3,'49a35d5c-1'])
Z([[7],[3,'action']])
Z(z[2])
Z(z[3])
Z([3,'uUpload'])
Z([[7],[3,'formData']])
Z([[7],[3,'headerToken']])
Z([3,'140'])
Z([3,'5'])
Z([3,' '])
Z([3,'49a35d5c-2'])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./packageStore/AfterSale/AddLogistics.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var oVC=_n('view')
_rz(z,oVC,'class',0,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
var aXC=_mz(z,'android-upload',['bind:__l',2,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(lWC,aXC)
}
else{lWC.wxVkey=2
var tYC=_mz(z,'u-upload',['action',6,'bind:__l',1,'class',2,'data-ref',3,'formData',4,'header',5,'height',6,'maxCount',7,'uploadText',8,'vueId',9,'width',10],[],e,s,gg)
_(lWC,tYC)
}
lWC.wxXCkey=1
lWC.wxXCkey=3
lWC.wxXCkey=3
_(r,oVC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/AfterSale/AddLogistics.wxml'] = [$gwx0_XC_3, './packageStore/AfterSale/AddLogistics.wxml'];else __wxAppCode__['packageStore/AfterSale/AddLogistics.wxml'] = $gwx0_XC_3( './packageStore/AfterSale/AddLogistics.wxml' );
	;__wxRoute = "packageStore/AfterSale/AddLogistics";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/AfterSale/AddLogistics.js";define("packageStore/AfterSale/AddLogistics.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/AfterSale/AddLogistics"],{2516:function(t,e,r){var n=r("551a");r.n(n).a},"2c0a":function(t,e,r){r.r(e);var n=r("e49b"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},"2e05":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={AndroidUpload:function(){return r.e("components/AndroidUpload/AndroidUpload").then(r.bind(null,"6e0c"))},uUpload:function(){return r.e("node-modules/uview-ui/components/u-upload/u-upload").then(r.bind(null,"eea8"))}},o=function(){this.$createElement,this._self._c},i=[]},"551a":function(t,e,r){},6588:function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("f669"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},e49b:function(e,r,n){(function(e){Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=n("9ab4"),i=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),a=n("60a3"),u=n("fb34"),c=n("b843");function s(e){return(s="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function l(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */l=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,o=Object.defineProperty||function(t,e,r){t[e]=r.value},i="function"==typeof Symbol?Symbol:{},a=i.iterator||"@@iterator",u=i.asyncIterator||"@@asyncIterator",c=i.toStringTag||"@@toStringTag";function f(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{f({},"")}catch(t){f=function(t,e,r){return t[e]=r}}function h(t,e,r,n){var i=e&&e.prototype instanceof g?e:g,a=Object.create(i.prototype),u=new P(n||[]);return o(a,"_invoke",{value:k(t,r,u)}),a}function d(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var p="suspendedStart",y="executing",m="completed",v={};function g(){}function b(){}function w(){}var S={};f(S,a,(function(){return this}));var L=Object.getPrototypeOf,_=L&&L(L(N([])));_&&_!==r&&n.call(_,a)&&(S=_);var I=w.prototype=g.prototype=Object.create(S);function x(t){["next","throw","return"].forEach((function(e){f(t,e,(function(t){return this._invoke(e,t)}))}))}function O(t,e){function r(o,i,a,u){var c=d(t[o],t,i);if("throw"!==c.type){var l=c.arg,f=l.value;return f&&"object"==s(f)&&n.call(f,"__await")?e.resolve(f.__await).then((function(t){r("next",t,a,u)}),(function(t){r("throw",t,a,u)})):e.resolve(f).then((function(t){l.value=t,a(l)}),(function(t){return r("throw",t,a,u)}))}u(c.arg)}var i;o(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return i=i?i.then(o,o):o()}})}function k(e,r,n){var o=p;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===m){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var u=n.delegate;if(u){var c=j(u,n);if(c){if(c===v)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===p)throw o=m,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var s=d(e,r,n);if("normal"===s.type){if(o=n.done?m:"suspendedYield",s.arg===v)continue;return{value:s.arg,done:n.done}}"throw"===s.type&&(o=m,n.method="throw",n.arg=s.arg)}}}function j(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,j(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),v;var i=d(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,v;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,v):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,v)}function E(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function A(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function P(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(E,this),this.reset(!0)}function N(e){if(e||""===e){var r=e[a];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var o=-1,i=function r(){for(;++o<e.length;)if(n.call(e,o))return r.value=e[o],r.done=!1,r;return r.value=t,r.done=!0,r};return i.next=i}}throw new TypeError(s(e)+" is not iterable")}return b.prototype=w,o(I,"constructor",{value:w,configurable:!0}),o(w,"constructor",{value:b,configurable:!0}),b.displayName=f(w,c,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,f(t,c,"GeneratorFunction")),t.prototype=Object.create(I),t},e.awrap=function(t){return{__await:t}},x(O.prototype),f(O.prototype,u,(function(){return this})),e.AsyncIterator=O,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new O(h(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(I),f(I,c,"Generator"),f(I,a,(function(){return this})),f(I,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=N,P.prototype={constructor:P,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(A),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return u.type="throw",u.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],u=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),s=n.call(a,"finallyLoc");if(c&&s){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,v):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),v},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),A(r),v}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;A(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:N(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),v}},e}function f(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,i,a,u=[],c=!0,s=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(t){s=!0,o=t}finally{try{if(!c&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(s)throw o}}return u}}(t,e)||function(t,e){if(t){if("string"==typeof t)return h(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?h(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function h(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function d(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,y(n.key),n)}}function y(t){var e=function(t,e){if("object"!=s(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=s(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==s(e)?e:String(e)}function m(t,e,r){return e=v(e),function(t,e){if(e&&("object"===s(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],v(t).constructor):e.apply(t,r))}function v(t){return(v=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function g(t,e){return(g=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var b=function(t){function r(){var t;return d(this,r),(t=m(this,r,arguments)).item={},t.shippinglist=null,t.shippingCompanyNamelist=[],t.shippingCompanyName="",t.shippingitem="",t.SendReturnQuery={goodsReturnId:0,logisticsId:0,logisticsName:"",logisticsNum:"",returnGoodsDesc:"",returnImgs:"",shipperCode:""},t.commentImgsFlag=!1,t.commentImgs="",t.action="".concat(u.globalConfig.shopBaseUrl,"/file/upload"),t.formData={folderId:-1},t.headerToken={Authorization:""},t.fileList=[],t.companyList=[],t.shopInfo={},t.isAndroid=!1,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&g(t,e)}(r,t),function(t,e,r){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"onLoad",value:function(){this.item=e.getStorageSync("itemLogistics");var t=e.getStorageSync("storage_key");this.headerToken.Authorization=t.token,this.getShopInfo(),this.getShippingCompany(),e.removeStorageSync("itemLogistics");var r=e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType,n=e.getSystemInfoSync().platform;this.isAndroid=r&&"ios"!==n}},{key:"onShow",value:function(){}},{key:"onReady",value:function(){this.isAndroid?this.fileList=this.$refs.AndroidUpload.lists:this.fileList=this.$refs.uUpload.lists}},{key:"getShopInfo",value:function(){return(0,o.__awaiter)(this,void 0,void 0,l().mark((function t(){var e,r,n,o;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.getShopInfo)({shopId:this.item.shopId});case 2:if(e=t.sent,r=f(e,2),n=r[0],o=r[1],!n){t.next=8;break}return t.abrupt("return");case 8:o&&(this.shopInfo=o.shopReturn);case 9:case"end":return t.stop()}}),t,this)})))}},{key:"getShippingCompany",value:function(){return(0,o.__awaiter)(this,void 0,void 0,l().mark((function t(){var e,r,n,o;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.shippingCompany)();case 2:if(e=t.sent,r=f(e,2),n=r[0],o=r[1],!n){t.next=8;break}return t.abrupt("return");case 8:o&&(this.shippinglist=o,this.companyList=this.shippinglist.map((function(t){return{label:t.dictName,value:t.dictId,id:t.dictId}})));case 9:case"end":return t.stop()}}),t,this)})))}},{key:"subimtTap",value:function(){if(this.SendReturnQuery.logisticsNum.trim()&&this.SendReturnQuery.logisticsName){if(this.isAndroid&&this.$refs.AndroidUpload?this.fileList=this.$refs.AndroidUpload.lists:this.$refs.uUpload&&(this.fileList=this.$refs.uUpload.lists),console.log(this.fileList),this.fileList.length>0){this.commentImgsFlag=!0;for(var t=0;t<this.fileList.length;t++)"string"==typeof this.fileList[t]?this.commentImgs+="".concat(this.fileList[t],","):"object"===s(this.fileList[t])&&(this.commentImgs+="".concat(this.fileList[t].response.data.url,","))}this.getSendReturnGoods()}else e.showToast({icon:"none",title:"请选择物流公司并填写物流编号"})}},{key:"getSendReturnGoods",value:function(){return(0,o.__awaiter)(this,void 0,void 0,l().mark((function t(){var r,n,o,i;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({mask:!0,title:"物流信息提交中..."}),t.next=3,(0,c.returnExpress)({orderId:this.item.orderId,afterId:this.item.afterInfo.afterId,express:this.SendReturnQuery.logisticsId,deliverFormid:this.SendReturnQuery.logisticsNum,reason:this.SendReturnQuery.returnGoodsDesc,image:this.commentImgs});case 3:if(r=t.sent,n=f(r,2),o=n[0],i=n[1],e.hideLoading(),!o){t.next=10;break}return t.abrupt("return");case 10:i&&(e.showToast({title:"提交成功",icon:"success"}),e.navigateBack({delta:1}));case 11:case"end":return t.stop()}}),t,this)})))}},{key:"change",value:function(t){this.SendReturnQuery.logisticsId=t.item.id,this.SendReturnQuery.logisticsName=t.item.label,this.SendReturnQuery.shipperCode=t.item.value}},{key:"copy",value:function(){e.setClipboardData({data:"".concat(this.shopInfo.returnPerson," ").concat(this.shopInfo.returnPhone," ").concat(this.shopInfo.returnAdress),success:function(){e.showToast({title:"复制成功",icon:"none"})}})}},{key:"bindPickerCompanyChange",value:function(t,e){var r=e[t.detail.value];this.SendReturnQuery.logisticsId=r.id,this.SendReturnQuery.logisticsName=r.label,this.SendReturnQuery.shipperCode=r.value}}]),r}(i.default);b=(0,o.__decorate)([(0,a.Component)({components:{AndroidUpload:function(){n.e("components/AndroidUpload/AndroidUpload").then(function(){return resolve(n("6e0c"))}.bind(null,n)).catch(n.oe)}}})],b),r.default=b}).call(this,n("543d").default)},f669:function(t,e,r){r.r(e);var n=r("2e05"),o=r("2c0a");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("2516");var a=r("f0c5"),u=Object(a.a)(o.default,n.b,n.c,!1,null,"1e4d6331",null,!1,n.a,void 0);e.default=u.exports}},[["6588","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/AfterSale/AddLogistics.js'});require("packageStore/AfterSale/AddLogistics.js");$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'submit data-v-b1eee134'])
Z([3,'content data-v-b1eee134'])
Z([[2,'!'],[[7],[3,'isVirtual']]])
Z([3,'__l'])
Z([3,'data-v-b1eee134'])
Z([[7],[3,'userAddressInfo']])
Z([3,'a7ba932e-1'])
Z(z[3])
Z([3,'__e'])
Z(z[8])
Z([[7],[3,'checkedCoupon']])
Z(z[4])
Z([[7],[3,'enableFlowList']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^showShopCoupons']],[[4],[[5],[[4],[[5],[1,'showShopCoupons']]]]]]]],[[4],[[5],[[5],[1,'^showDiscount']],[[4],[[5],[[4],[[5],[1,'showDiscount']]]]]]]]])
Z([[7],[3,'goodType']])
Z([[7],[3,'isVirtual']])
Z([[7],[3,'promotionInfoDTO']])
Z([[7],[3,'settlement']])
Z([3,'a7ba932e-2'])
Z([3,'order-confirm-box data-v-b1eee134'])
Z([3,'padding-bottom:30rpx;'])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'goodType']],[1,'exchange']],[[6],[[7],[3,'settlement']],[3,'shops']]],[[6],[[6],[[6],[[6],[[6],[[7],[3,'settlement']],[3,'shops']],[1,0]],[3,'skus']],[1,0]],[3,'totalEnergyPrice']]])
Z([[2,'>'],[[7],[3,'totalPrice']],[1,0]])
Z([[2,'&&'],[[7],[3,'isRegionalScope']],[[2,'!'],[[7],[3,'isVirtual']]]])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[1,'btn']],[1,'data-v-b1eee134']],[[2,'?:'],[[7],[3,'submitActive']],[1,'active'],[1,'']]],[[2,'?:'],[[2,'!'],[[2,'!'],[[7],[3,'goodType']]]],[1,'btn-energy'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'submitOrder']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'block']])
Z(z[3])
Z(z[4])
Z([3,'flower'])
Z([3,'a7ba932e-3'])
Z(z[3])
Z(z[8])
Z(z[8])
Z(z[10])
Z([3,'data-v-b1eee134 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^updateIsShowDiscount']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_sync']],[[4],[[5],[[5],[[5],[1,'$0']],[1,'isShowDiscount']],[1,'$event']]]],[[4],[[5],[1,'']]]]]]]]]],[[4],[[5],[[5],[1,'^updateIsShowDiscount']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_sync']],[[4],[[5],[[5],[[5],[1,'$0']],[1,'isShowDiscount']],[1,'$event']]]],[[4],[[5],[1,'']]]]]]]]]],[[4],[[5],[[5],[1,'^couponItemTap']],[[4],[[5],[[4],[[5],[1,'couponItemTap']]]]]]]]])
Z([3,'couponPopup'])
Z(z[12])
Z([[7],[3,'isShowDiscount']])
Z([[7],[3,'unableFlowList']])
Z([3,'a7ba932e-4'])
Z(z[3])
Z(z[37])
Z([3,'remindPopup'])
Z([[7],[3,'strongRemindContent']])
Z([3,'a7ba932e-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./packageStore/Confirm/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
var b1C=_n('view')
_rz(z,b1C,'class',0,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',1,e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,2,e,s,gg)){x3C.wxVkey=1
var o4C=_mz(z,'goods-confirm-address',['bind:__l',3,'class',1,'info',2,'vueId',3],[],e,s,gg)
_(x3C,o4C)
}
var f5C=_mz(z,'goods-confirm-detail',['bind:__l',7,'bind:showDiscount',1,'bind:showShopCoupons',2,'checkedCoupon',3,'class',4,'couponsList',5,'data-event-opts',6,'goodType',7,'isVirtual',8,'promotionInfoDTO',9,'settlement',10,'vueId',11],[],e,s,gg)
_(o2C,f5C)
x3C.wxXCkey=1
x3C.wxXCkey=3
_(b1C,o2C)
var c6C=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var o8C=_n('view')
_rz(z,o8C,'class',21,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,22,e,s,gg)){c9C.wxVkey=1
var o0C=_v()
_(c9C,o0C)
if(_oz(z,23,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
}
else{c9C.wxVkey=2
}
c9C.wxXCkey=1
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,24,e,s,gg)){h7C.wxVkey=1
}
else{h7C.wxVkey=2
var lAD=_mz(z,'button',['bindtap',25,'class',1,'data-event-opts',2],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,28,e,s,gg)){aBD.wxVkey=1
var tCD=_mz(z,'u-loading',['bind:__l',29,'class',1,'mode',2,'vueId',3],[],e,s,gg)
_(aBD,tCD)
}
else{aBD.wxVkey=2
}
aBD.wxXCkey=1
aBD.wxXCkey=3
_(h7C,lAD)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
_(b1C,c6C)
var eDD=_mz(z,'discount-popup',['bind:__l',33,'bind:couponItemTap',1,'bind:updateIsShowDiscount',2,'checkedCoupon',3,'class',4,'data-event-opts',5,'data-ref',6,'enableFlowList',7,'isShowDiscount',8,'unableFlowList',9,'vueId',10],[],e,s,gg)
_(b1C,eDD)
var bED=_mz(z,'remind-popup',['bind:__l',44,'class',1,'data-ref',2,'tip',3,'vueId',4],[],e,s,gg)
_(b1C,bED)
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Confirm/Index.wxml'] = [$gwx0_XC_4, './packageStore/Confirm/Index.wxml'];else __wxAppCode__['packageStore/Confirm/Index.wxml'] = $gwx0_XC_4( './packageStore/Confirm/Index.wxml' );
	;__wxRoute = "packageStore/Confirm/Index";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Confirm/Index.js";define("packageStore/Confirm/Index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Confirm/Index"],{"0fbb":function(e,t,o){},"1c0e":function(e,t,o){(function(e,t){o("6cdc");var r=function(e){return e&&e.__esModule?e:{default:e}}(o("8210"));e.__webpack_require_UNI_MP_PLUGIN__=o,t(r.default)}).call(this,o("bc2e").default,o("543d").createPage)},2443:function(e,t,o){o.r(t);var r=o("5641"),n=o.n(r);for(var i in r)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(i);t.default=n.a},5641:function(t,o,r){(function(t){function n(t){return(n="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=r("9ab4"),s=r("60a3"),a=r("a5be"),c=r("4bb5"),u=r("b843"),l=r("6022"),d=r("780d");function h(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */h=function(){return t};var e,t={},o=Object.prototype,r=o.hasOwnProperty,i=Object.defineProperty||function(e,t,o){e[t]=o.value},s="function"==typeof Symbol?Symbol:{},a=s.iterator||"@@iterator",c=s.asyncIterator||"@@asyncIterator",u=s.toStringTag||"@@toStringTag";function l(e,t,o){return Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{l({},"")}catch(e){l=function(e,t,o){return e[t]=o}}function d(e,t,o,r){var n=t&&t.prototype instanceof g?t:g,s=Object.create(n.prototype),a=new j(r||[]);return i(s,"_invoke",{value:_(e,o,a)}),s}function p(e,t,o){try{return{type:"normal",arg:e.call(t,o)}}catch(e){return{type:"throw",arg:e}}}t.wrap=d;var f="suspendedStart",m="executing",y="completed",v={};function g(){}function b(){}function I(){}var k={};l(k,a,(function(){return this}));var S=Object.getPrototypeOf,w=S&&S(S(D([])));w&&w!==o&&r.call(w,a)&&(k=w);var T=I.prototype=g.prototype=Object.create(k);function P(e){["next","throw","return"].forEach((function(t){l(e,t,(function(e){return this._invoke(t,e)}))}))}function x(e,t){function o(i,s,a,c){var u=p(e[i],e,s);if("throw"!==u.type){var l=u.arg,d=l.value;return d&&"object"==n(d)&&r.call(d,"__await")?t.resolve(d.__await).then((function(e){o("next",e,a,c)}),(function(e){o("throw",e,a,c)})):t.resolve(d).then((function(e){l.value=e,a(l)}),(function(e){return o("throw",e,a,c)}))}c(u.arg)}var s;i(this,"_invoke",{value:function(e,r){function n(){return new t((function(t,n){o(e,r,t,n)}))}return s=s?s.then(n,n):n()}})}function _(t,o,r){var n=f;return function(i,s){if(n===m)throw new Error("Generator is already running");if(n===y){if("throw"===i)throw s;return{value:e,done:!0}}for(r.method=i,r.arg=s;;){var a=r.delegate;if(a){var c=O(a,r);if(c){if(c===v)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if(n===f)throw n=y,r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n=m;var u=p(t,o,r);if("normal"===u.type){if(n=r.done?y:"suspendedYield",u.arg===v)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n=y,r.method="throw",r.arg=u.arg)}}}function O(t,o){var r=o.method,n=t.iterator[r];if(n===e)return o.delegate=null,"throw"===r&&t.iterator.return&&(o.method="return",o.arg=e,O(t,o),"throw"===o.method)||"return"!==r&&(o.method="throw",o.arg=new TypeError("The iterator does not provide a '"+r+"' method")),v;var i=p(n,t.iterator,o.arg);if("throw"===i.type)return o.method="throw",o.arg=i.arg,o.delegate=null,v;var s=i.arg;return s?s.done?(o[t.resultName]=s.value,o.next=t.nextLoc,"return"!==o.method&&(o.method="next",o.arg=e),o.delegate=null,v):s:(o.method="throw",o.arg=new TypeError("iterator result is not an object"),o.delegate=null,v)}function C(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function L(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function j(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(C,this),this.reset(!0)}function D(t){if(t||""===t){var o=t[a];if(o)return o.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var i=-1,s=function o(){for(;++i<t.length;)if(r.call(t,i))return o.value=t[i],o.done=!1,o;return o.value=e,o.done=!0,o};return s.next=s}}throw new TypeError(n(t)+" is not iterable")}return b.prototype=I,i(T,"constructor",{value:I,configurable:!0}),i(I,"constructor",{value:b,configurable:!0}),b.displayName=l(I,u,"GeneratorFunction"),t.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===b||"GeneratorFunction"===(t.displayName||t.name))},t.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,I):(e.__proto__=I,l(e,u,"GeneratorFunction")),e.prototype=Object.create(T),e},t.awrap=function(e){return{__await:e}},P(x.prototype),l(x.prototype,c,(function(){return this})),t.AsyncIterator=x,t.async=function(e,o,r,n,i){void 0===i&&(i=Promise);var s=new x(d(e,o,r,n),i);return t.isGeneratorFunction(o)?s:s.next().then((function(e){return e.done?e.value:s.next()}))},P(T),l(T,u,"Generator"),l(T,a,(function(){return this})),l(T,"toString",(function(){return"[object Generator]"})),t.keys=function(e){var t=Object(e),o=[];for(var r in t)o.push(r);return o.reverse(),function e(){for(;o.length;){var r=o.pop();if(r in t)return e.value=r,e.done=!1,e}return e.done=!0,e}},t.values=D,j.prototype={constructor:j,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=e,this.done=!1,this.delegate=null,this.method="next",this.arg=e,this.tryEntries.forEach(L),!t)for(var o in this)"t"===o.charAt(0)&&r.call(this,o)&&!isNaN(+o.slice(1))&&(this[o]=e)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var o=this;function n(r,n){return a.type="throw",a.arg=t,o.next=r,n&&(o.method="next",o.arg=e),!!n}for(var i=this.tryEntries.length-1;i>=0;--i){var s=this.tryEntries[i],a=s.completion;if("root"===s.tryLoc)return n("end");if(s.tryLoc<=this.prev){var c=r.call(s,"catchLoc"),u=r.call(s,"finallyLoc");if(c&&u){if(this.prev<s.catchLoc)return n(s.catchLoc,!0);if(this.prev<s.finallyLoc)return n(s.finallyLoc)}else if(c){if(this.prev<s.catchLoc)return n(s.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<s.finallyLoc)return n(s.finallyLoc)}}}},abrupt:function(e,t){for(var o=this.tryEntries.length-1;o>=0;--o){var n=this.tryEntries[o];if(n.tryLoc<=this.prev&&r.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===e||"continue"===e)&&i.tryLoc<=t&&t<=i.finallyLoc&&(i=null);var s=i?i.completion:{};return s.type=e,s.arg=t,i?(this.method="next",this.next=i.finallyLoc,v):this.complete(s)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),v},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var o=this.tryEntries[t];if(o.finallyLoc===e)return this.complete(o.completion,o.afterLoc),L(o),v}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var o=this.tryEntries[t];if(o.tryLoc===e){var r=o.completion;if("throw"===r.type){var n=r.arg;L(o)}return n}}throw new Error("illegal catch attempt")},delegateYield:function(t,o,r){return this.delegate={iterator:D(t),resultName:o,nextLoc:r},"next"===this.method&&(this.arg=e),v}},t}function p(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var o=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=o){var r,n,i,s,a=[],c=!0,u=!1;try{if(i=(o=o.call(e)).next,0===t){if(Object(o)!==o)return;c=!1}else for(;!(c=(r=i.call(o)).done)&&(a.push(r.value),a.length!==t);c=!0);}catch(e){u=!0,n=e}finally{try{if(!c&&null!=o.return&&(s=o.return(),Object(s)!==s))return}finally{if(u)throw n}}return a}}(e,t)||function(e,t){if(e){if("string"==typeof e)return f(e,t);var o=Object.prototype.toString.call(e).slice(8,-1);return"Object"===o&&e.constructor&&(o=e.constructor.name),"Map"===o||"Set"===o?Array.from(e):"Arguments"===o||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?f(e,t):void 0}}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function f(e,t){(null==t||t>e.length)&&(t=e.length);for(var o=0,r=new Array(t);o<t;o++)r[o]=e[o];return r}function m(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function y(e,t){for(var o=0;o<t.length;o++){var r=t[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,v(r.key),r)}}function v(e){var t=function(e,t){if("object"!=n(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var r=o.call(e,t);if("object"!=n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==n(t)?t:String(t)}function g(e,t,o){return t=b(t),function(e,t){if(t&&("object"===n(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],b(e).constructor):t.apply(e,o))}function b(e){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function I(e,t){return(I=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var k=(0,c.namespace)("auth"),S=(0,c.namespace)("system"),w=(0,c.namespace)("train"),T=function(e){function o(){var e;return m(this,o),(e=g(this,o,arguments)).orderType=1,e.orderId="",e.wechatorderId="",e.receiveId="",e.sumitType=4,e.paymentMode=1,e.settlement={},e.skuItemDTOList=[],e.userAddressInfo={},e.oneClickSubmit=!0,e.couponType=0,e.couponsList=[],e.totalCount=0,e.totalPrice=0,e.selectShopCoupon=[],e.checkedPlatformCoupon=void 0,e.isRegionalScope=!1,e.shopIndex=0,e.discountPrice=0,e.distributionPrice=0,e.reduceMoney=0,e.submitActive=!0,e.promotionInfoDTO={couponId:0,ifAdd:1,reduceMoney:0},e.isShowDiscount=!1,e.isShopCoupons=!1,e.shopCouponslist=[],e.enableFlowList=[],e.unableFlowList=[],e.checkedCoupon=null,e.isVirtual=!1,e.goodType="",e.strongRemindContent="",e.block=!1,e.timer=null,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&I(e,t)}(o,e),function(e,t,o){t&&y(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(o,[{key:"handler",value:function(e){var t,o;e&&(null===(t=e[0])||void 0===t?void 0:t.skus)&&0==(null===(o=e[0])||void 0===o?void 0:o.skus[0].ifLogistics)&&(this.isVirtual=!0)}},{key:"onLoad",value:function(e){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function t(){var o,r,n,i=this;return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return this.goodType=e.goodType,t.next=3,(0,l.getGoods)({shopId:Number(e.shopId),productId:e.productId,skuId:e.skuId,classifyAttribute:e.classifyAttribute,terminal:1});case 3:return o=t.sent,r=p(o,2),n=r[1],t.next=8,this.getUserInfo();case 8:this.$nextTick((function(){n.strongRemindContent&&n.strongRemindShow&&(i.strongRemindContent=n.strongRemindContent,i.$refs.remindPopup.popUpShow=!0)}));case 9:case"end":return t.stop()}}),t,this)})))}},{key:"onShow",value:function(){t.getStorageSync("receiveItem")&&(this.receiveId=t.getStorageSync("receiveItem").receiveId),""!=t.getStorageSync("skuItemDTOList")&&(this.skuItemDTOList=t.getStorageSync("skuItemDTOList"),this.getSettlement()),this.oneClickSubmit=!0}},{key:"getSettlement",value:function(){var e;return(0,i.__awaiter)(this,void 0,void 0,h().mark((function o(){var r,n,i,s,c,l,d,f,m,y=this;return h().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.next=2,(0,u.getOrderDetail)({type:this.orderType,shops:this.skuItemDTOList,receiveId:this.receiveId});case 2:if(r=o.sent,n=p(r,2),i=n[0],s=n[1],!i){o.next=8;break}return o.abrupt("return");case 8:if(this.settlement=s,c=this.settlement.shops[0],this.goodType){o.next=18;break}return this.checkedCoupon=null,o.next=14,(0,u.getCoupon)({skuId:this.skuItemDTOList[0].skus[0].skuId.toString(),orderPrice:c.total.toFixed(2).toString()});case 14:l=o.sent,d=p(l,2),(f=d[1])&&(this.enableFlowList=f.enableFlowList,this.unableFlowList=f.unableFlowList,(null===(e=this.enableFlowList)||void 0===e?void 0:e.length)>0&&(this.checkedCoupon=this.enableFlowList[0]));case 18:this.settlement.shops.forEach((function(e){e.totalAfterDiscount=e.total,e.pricing=0})),this.settlement.receive.receiveAdress||this.settlement.shops.forEach((function(e){y.totalCount+=e.number,y.totalPrice+=e.total||e.totalAfterDiscount})),this.settlement.coupons.length>0&&this.settlement.coupons.forEach((function(e){e.checked=!1})),t.getStorageSync("receiveItem")?(m=t.getStorageSync("receiveItem"),this.userAddressInfo=m,this.receiveId=m.receiveId,this.userAddressInfo.receivePhone=(0,a.hidden)(this.userAddressInfo.receivePhone,3,4)):s.receive&&(this.receiveId=s.receive.receiveId,this.userAddressInfo=s.receive,this.userAddressInfo.receivePhone=(0,a.hidden)(this.userAddressInfo.receivePhone,3,4)),t.removeStorageSync("receiveItem"),this.getTotal(),this.isReceiveCan();case 25:case"end":return o.stop()}}),o,this)})))}},{key:"isReceiveCan",value:function(){var e=this;this.settlement.shops.forEach((function(o){e.isRegionalScope=o.receiveNotMatch,e.isRegionalScope&&!e.isVirtual&&t.showToast({title:"当前地址不支持配送",icon:"none"})}))}},{key:"couponItemTap",value:function(e){this.checkedCoupon=e,this.getTotal()}},{key:"getTotal",value:function(){var e=this;this.totalPrice=0,this.totalCount=0;for(var t=0,o=this.settlement.shops.length,r=0;r<o;r++)this.totalPrice+=parseFloat(this.settlement.shops[r].totalAfterDiscount),t+=parseFloat(this.settlement.shops[r].totalAfterDiscount),this.totalCount+=this.settlement.shops[r].number;if(this.checkedCoupon){var n=this.checkedCoupon.extraContent.MK_DISCOUNT_AMOUNT/100;this.totalPrice=t-n}this.settlement.shops.forEach((function(t){e.totalPrice+=t.distribution.distributionPrice||0}));var i=JSON.parse(JSON.stringify(this.totalPrice)).toFixed(2);this.totalPrice=Number(i)}},{key:"showDiscount",value:function(){for(var e=0;e<this.selectShopCoupon.length;e++)if(0==this.selectShopCoupon[e].ifAdd)return t.showToast({title:"不可叠加已选择的店铺券",icon:"none"}),!1;this.isShowDiscount=!0}},{key:"showShopCoupons",value:function(e){var t=e.shopCouponslist,o=e.shopIndex,r=void 0===o?0:o;this.isShopCoupons=!0,this.shopCouponslist=t,this.shopIndex=r}},{key:"submitOrder",value:function(){var e,o,r,n,s,a;return(0,i.__awaiter)(this,void 0,void 0,h().mark((function i(){var c,f,m,y,v,g,b,I,k,S,w,T,P,x,_,O,C,L,j,D,E,A,N,F,M,U,R,G,$,V,Y,z,J,q,B,W,K,H=this;return h().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(this.block=!0,this.$forceUpdate(),this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){H.block=!1,H.$forceUpdate()}),4e3),!this.oneClickSubmit){i.next=129;break}if(this.oneClickSubmit=!1,!this.userAddressInfo.receiveName&&!this.isVirtual){i.next=126;break}for(t.showLoading({mask:!0,title:"订单提交中..."}),setTimeout((function(){t.hideLoading()}),2e3),c=0,this.promotionInfoDTO.couponId&&(c=this.promotionInfoDTO.couponId),f={shopDiscountId:null,collageId:null,type:"exchange"===this.goodType?5:this.sumitType,shopGroupWorkId:null,receiveId:this.isVirtual?null:this.receiveId,couponId:c,price:this.totalPrice,remark:"",shops:[],discountPrice:this.discountPrice,shopSeckillId:null,source:0,paymentMode:1,subPaymentMode:3},""!=this.skuItemDTOList&&(this.skuItemDTOList[0].shopDiscountId>0?f.shopDiscountId=this.skuItemDTOList[0].shopDiscountId:this.skuItemDTOList[0].shopSeckillId>0&&(f.shopSeckillId=this.skuItemDTOList[0].shopSeckillId)),m=this.settlement.shops.length,y=0;y<m;y++)for((v={}).shopId=this.settlement.shops[y].shopId,v.sceneId=this.settlement.shops[y].sceneId,v.distribution={},v.skus=[],this.settlement.shops[y].currentCoupon&&(v.id=this.settlement.shops[y].currentCoupon.id),f.shops.push(v),f.shops[y].distribution.distributionPrice=this.settlement.shops[y].distribution.distributionPrice,f.shops[y].distribution.distributionName=this.settlement.shops[y].distribution.distributionName,f.shops[y].distribution.logisticsId=this.settlement.shops[y].distribution.logisticsId,g=this.settlement.shops[y].skus.length,b=0;b<g;b++)I={},k=this.settlement.shops[y].skus[b],I.skuId=k.skuId,I.number=k.number,I.ifLogistics=k.ifLogistics,I.selected=k.selected,I.platformSeckillId=k.platformSeckillId,I.platformDiscountId=k.platformDiscountId,I.shopSeckillId=k.shopSeckillId,I.shopDiscountId=k.shopDiscountId,I.sceneId=k.sceneId,I.priceId=k.priceId,I.useMember=k.useMember,I.composeId=k.composeId,I.buyerShopCouponId=k.buyerShopCouponId,I.buyerCouponId=k.buyerCouponId,I.productId=k.productId,f.shops[y].skus.push(I);return S=t.getSystemInfoSync().mPaaS||t.getSystemInfoSync().platformType,f.source=1,f.paymentMode=1,f.subPaymentMode=3,this.checkedCoupon&&(f.jsCouponActivityId=this.checkedCoupon.activityId,f.jsCouponFlowId=this.checkedCoupon.flowId,f.jsCouponDiscountPrice=this.checkedCoupon.extraContent.MK_DISCOUNT_AMOUNT/100),t.hideLoading(),t.showLoading({mask:!0,title:"结算中..."}),console.log("结算",f),i.next=25,(0,u.submitOrder)(f);case 25:if(w=i.sent,T=p(w,2),P=T[0],x=T[1],!P){i.next=32;break}return"10086"===P.code||"900002"===P.code?(t.hideLoading(),this.oneClickSubmit=!0,t.showToast({title:"".concat(P.message),icon:"none"})):(t.hideLoading(),this.oneClickSubmit=!0,t.showToast({title:"库存不足",icon:"none"})),i.abrupt("return");case 32:if(_=(null===(r=null===(o=null===(e=this.settlement)||void 0===e?void 0:e.shops[0])||void 0===o?void 0:o.skus[0])||void 0===r?void 0:r.productName)||"",O=(null===(a=null===(s=null===(n=this.settlement)||void 0===n?void 0:n.shops[0])||void 0===s?void 0:s.skus[0])||void 0===a?void 0:a.value)||"",S?(0,d.js_trackEvent)({event:"Shop_Good_Detail_Submit",obj:{goodName:_,skuName:O}}):this.biz.trackEvent("Shop_Good_Detail_Buy",{goodName:_,skuName:O}),C=x,this.orderId=x.childOrderId,this.$forceUpdate(),t.removeStorage({key:"orderId",success:function(e){console.log("移除成功".concat(e))}}),t.setStorage({key:"orderId",data:{orderId:this.orderId},success:function(){console.log("存储成功")}}),C.type=1,C.paymentMode=f.paymentMode,C.prodName="久事商城订单",this.checkedCoupon&&(C.voucherFlowId=this.checkedCoupon.flowId,C.voucherBizId=this.skuItemDTOList[0].skus[0].skuId.toString()),!S){i.next=92;break}return L=t.getSystemInfoSync(),j="android","android"===L.platform?j="android":"ios"===L.platform&&(j="ios"),C=Object.assign(Object.assign({},C),{osType:j}),i.next=51,(0,u.appPay)(C);case 51:if(D=i.sent,E=p(D,2),A=E[0],N=E[1],t.hideLoading(),!A){i.next=60;break}return this.submitActive=!0,t.showToast({title:"支付失败",icon:"none"}),i.abrupt("return");case 60:if("exchange"!==this.goodType||f.price||"PAY_SUCCESS"!==N.orderStatus){i.next=69;break}return i.next=63,(0,d.js_getAppVersion)();case 63:return F=i.sent,(M=F?F.data.version:null)&&M>"1.5.2"?t.redirectTo({url:"/packagePages/PaymentSucceed/PaymentSucceed?orderId=".concat(this.orderId,"&type=pay&bizType=shop&goodType=exchange")}):t.redirectTo({url:"/packageStore/OrderDetail/OrderDetail?orderId=".concat(this.orderId).concat(this.goodType?"&goodType=exchange":"")}),i.abrupt("return");case 69:if("exchange"!==this.goodType||f.price||"PAY_SUCCESS"===N.orderStatus){i.next=72;break}return t.redirectTo({url:"/packagePages/MyOrder/MyOrder"}),i.abrupt("return");case 72:return N.authCode=this.userInfo.authToken,N.bussinessType="restaurant",i.next=76,(0,d.js_pay)(N);case 76:if(i.sent.data.result){i.next=82;break}t.redirectTo({url:"/packagePages/MyOrder/MyOrder"}),i.next=90;break;case 82:return(0,d.js_trackEvent)({event:"PAY_SUCCESS",obj:{category:"商城",name:this.settlement.shops[0].skus[0].productName,orderId:this.orderId,alipayUid:this.userInfo.alipayUid,wechatUid:this.userInfo.wechatUid,price:this.totalPrice.toFixed(2),channel:this.trackChannel,from:this.trackFrom}}),this.setSystemSingleState(["trackChannel",""]),this.setSystemSingleState(["trackFrom",""]),i.next=87,(0,d.js_getAppVersion)();case 87:U=i.sent,(R=U?U.data.version:null)&&R>"1.5.2"?t.redirectTo({url:"/packagePages/PaymentSucceed/PaymentSucceed?orderId=".concat(this.orderId,"&type=pay&bizType=shop").concat(this.goodType?"&goodType=exchange":"")}):t.redirectTo({url:"/packageStore/OrderDetail/OrderDetail?orderId=".concat(this.orderId).concat(this.goodType?"&goodType=exchange":"")});case 90:i.next=124;break;case 92:return i.next=94,(0,u.miniProgramPay)(Object.assign(Object.assign({},C),{osType:this.systemInfo.hostName&&"WeChat"===this.systemInfo.hostName?"wechat_mini":"alipay_mini"}));case 94:if(G=i.sent,$=p(G,2),V=$[0],Y=$[1],z="/packagePages/PaymentSucceed/PaymentSucceed?orderId=".concat(this.orderId,"&type=pay&bizType=shop").concat(this.goodType?"&goodType=exchange":""),t.hideLoading(),!V){i.next=104;break}return this.submitActive=!0,t.showToast({title:"支付失败",icon:"none"}),i.abrupt("return");case 104:if("exchange"!==this.goodType||f.price||"PAY_SUCCESS"!==Y.orderState){i.next=109;break}return t.redirectTo({url:"/packagePages/PaymentSucceed/PaymentSucceed?orderId=".concat(this.orderId,"&type=pay&bizType=shop&goodType=exchange")}),i.abrupt("return");case 109:if("exchange"!==this.goodType||f.price||"PAY_SUCCESS"===Y.orderState){i.next=112;break}return t.redirectTo({url:"/packagePages/MyOrder/MyOrder"}),i.abrupt("return");case 112:return J=JSON.parse(Y.orderStr),i.next=115,(0,l.getProvider)();case 115:return q=i.sent,J.provider=q,i.next=119,(0,l.requestPay)(Object.assign({},J));case 119:B=i.sent,W=p(B,2),K=W[0],W[1],K?t.redirectTo({url:"/packagePages/MyOrder/MyOrder"}):(this.biz.trackEvent("PAY_SUCCESS",{category:"商城",name:this.settlement.shops[0].skus[0].productName,orderId:this.orderId,alipayUid:this.userInfo.alipayUid,wechatUid:this.userInfo.wechatUid,price:this.totalPrice.toFixed(2),channel:this.trackChannel,from:this.trackFrom}),this.setSystemSingleState(["trackChannel",""]),this.setSystemSingleState(["trackFrom",""]),t.redirectTo({url:z}));case 124:i.next=127;break;case 126:t.showToast({icon:"none",title:"请选择收货地址"});case 127:i.next=130;break;case 129:t.showToast({title:"已提交，请勿重新操作！",icon:"none"});case 130:case"end":return i.stop()}}),i,this)})))}},{key:"onUnload",value:function(){t.hideLoading()}}]),o}(s.Vue);(0,i.__decorate)([k.State("userInfo")],T.prototype,"userInfo",void 0),(0,i.__decorate)([k.Action("getUserInfo")],T.prototype,"getUserInfo",void 0),(0,i.__decorate)([S.State("systemInfo")],T.prototype,"systemInfo",void 0),(0,i.__decorate)([w.State("trainDetailNew")],T.prototype,"trainDetailNew",void 0),(0,i.__decorate)([S.State("trackChannel")],T.prototype,"trackChannel",void 0),(0,i.__decorate)([S.State("trackFrom")],T.prototype,"trackFrom",void 0),(0,i.__decorate)([S.Mutation("setSingleState")],T.prototype,"setSystemSingleState",void 0),(0,i.__decorate)([(0,s.Watch)("skuItemDTOList",{deep:!0})],T.prototype,"handler",null),(0,i.__decorate)([(0,a.Throttle)(4e3)],T.prototype,"submitOrder",null),T=(0,i.__decorate)([(0,s.Component)({components:{GoodsConfirmAddress:function(){r.e("packageStore/Confirm/components/Address").then(function(){return resolve(r("8b98"))}.bind(null,r)).catch(r.oe)},GoodsConfirmDetail:function(){r.e("packageStore/Confirm/components/Detail").then(function(){return resolve(r("88b0"))}.bind(null,r)).catch(r.oe)},DiscountPopup:function(){r.e("packageStore/Confirm/components/DiscountPopup").then(function(){return resolve(r("5bff"))}.bind(null,r)).catch(r.oe)},RemindPopup:function(){r.e("components/RemindPopup/RemindPopup").then(function(){return resolve(r("4413"))}.bind(null,r)).catch(r.oe)}},filters:{clip2Decimal:function(e){return null==e?"0.00":(parseInt((100*e).toString())/100).toFixed(2)}}})],T),o.default=T}).call(this,r("543d").default)},8210:function(e,t,o){o.r(t);var r=o("f0d9"),n=o("2443");for(var i in n)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(i);o("e29f");var s=o("f0c5"),a=Object(s.a)(n.default,r.b,r.c,!1,null,"b1eee134",null,!1,r.a,void 0);t.default=a.exports},e29f:function(e,t,o){var r=o("0fbb");o.n(r).a},f0d9:function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return i})),o.d(t,"a",(function(){return r}));var r={uLoading:function(){return o.e("node-modules/uview-ui/components/u-loading/u-loading").then(o.bind(null,"1bfa"))},RemindPopup:function(){return o.e("components/RemindPopup/RemindPopup").then(o.bind(null,"4413"))}},n=function(){var e=this,t=(e.$createElement,e._self._c,"exchange"===e.goodType&&e.settlement.shops&&e.settlement.shops[0].skus[0].totalEnergyPrice||!(e.totalPrice>0)?null:e.totalPrice.toFixed(2));e.$mp.data=Object.assign({},{$root:{g0:t}})},i=[]}},[["1c0e","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/Confirm/Index.js'});require("packageStore/Confirm/Index.js");$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./packageStore/Confirm/components/Address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Confirm/components/Address.wxml'] = [$gwx0_XC_5, './packageStore/Confirm/components/Address.wxml'];else __wxAppCode__['packageStore/Confirm/components/Address.wxml'] = $gwx0_XC_5( './packageStore/Confirm/components/Address.wxml' );
	;__wxRoute = "packageStore/Confirm/components/Address";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Confirm/components/Address.js";define("packageStore/Confirm/components/Address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Confirm/components/Address"],{"48f2":function(e,t,n){n.d(t,"b",(function(){return o})),n.d(t,"c",(function(){return r})),n.d(t,"a",(function(){}));var o=function(){this.$createElement,this._self._c},r=[]},7794:function(e,t,n){},"88aa":function(e,t,n){var o=n("7794");n.n(o).a},"8b98":function(e,t,n){n.r(t);var o=n("48f2"),r=n("e99b");for(var c in r)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(c);n("88aa");var i=n("f0c5"),u=Object(i.a)(r.default,o.b,o.c,!1,null,"250045d3",null,!1,o.a,void 0);t.default=u.exports},c083:function(t,n,o){(function(t){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),i=o("60a3"),u=o("0b42");function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function f(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,l(o.key),o)}}function l(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function p(e,t,n){return t=s(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],s(e).constructor):t.apply(e,n))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var d=function(e){function n(){var e;return a(this,n),(e=p(this,n,arguments)).STOREADDRESSICON=u.STOREADDRESSICON,e.GRAYARROW=u.GRAYARROW,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(n,e),function(e,t,n){t&&f(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(n,[{key:"addAddressTap",value:function(){t.navigateTo({url:"/packageStore/AddressList/AddressList?ordertype=1"})}}]),n}(i.Vue);(0,c.__decorate)([(0,i.Prop)({type:Object})],d.prototype,"info",void 0),d=(0,c.__decorate)([i.Component],d),n.default=d}).call(this,o("543d").default)},e99b:function(e,t,n){n.r(t);var o=n("c083"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);t.default=r.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Confirm/components/Address-create-component",{"packageStore/Confirm/components/Address-create-component":function(e,t,n){n("543d").createComponent(n("8b98"))}},[["packageStore/Confirm/components/Address-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Confirm/components/Address.js'});require("packageStore/Confirm/components/Address.js");$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item data-v-cfe0a118'])
Z([3,'info data-v-cfe0a118'])
Z([[2,'&&'],[[7],[3,'useable']],[[6],[[7],[3,'item']],[3,'awardDesc']]])
Z([[2,'!'],[[7],[3,'useable']]])
Z([[7],[3,'useable']])
Z([3,'__l'])
Z([3,'data-v-cfe0a118'])
Z([[2,'?:'],[[7],[3,'checked']],[1,'#ea364c'],[1,'#999']])
Z([[2,'?:'],[[7],[3,'checked']],[1,'checkmark-circle-fill'],[1,'checkmark-circle']])
Z([3,'48'])
Z([3,'margin-right:24rpx;'])
Z([3,'290b6c09-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./packageStore/Confirm/components/CouponItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var cJD=_n('view')
_rz(z,cJD,'class',1,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,2,e,s,gg)){hKD.wxVkey=1
}
else{hKD.wxVkey=2
var oLD=_v()
_(hKD,oLD)
if(_oz(z,3,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
}
hKD.wxXCkey=1
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,4,e,s,gg)){fID.wxVkey=1
var cMD=_mz(z,'u-icon',['bind:__l',5,'class',1,'color',2,'name',3,'size',4,'style',5,'vueId',6],[],e,s,gg)
_(fID,cMD)
}
fID.wxXCkey=1
fID.wxXCkey=3
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Confirm/components/CouponItem.wxml'] = [$gwx0_XC_6, './packageStore/Confirm/components/CouponItem.wxml'];else __wxAppCode__['packageStore/Confirm/components/CouponItem.wxml'] = $gwx0_XC_6( './packageStore/Confirm/components/CouponItem.wxml' );
	;__wxRoute = "packageStore/Confirm/components/CouponItem";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Confirm/components/CouponItem.js";define("packageStore/Confirm/components/CouponItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Confirm/components/CouponItem"],{"04ae":function(t,n,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),u=o("a5be"),i=function(e){return e&&e.__esModule?e:{default:e}}(o("66fd")),a=o("60a3"),f=o("0b42");function l(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,s(o.key),o)}}function s(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function b(e,t,n){return t=d(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],d(e).constructor):t.apply(e,n))}function d(e){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function _(e,t){return(_=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function t(){var e;return l(this,t),(e=b(this,t,arguments)).REDCOUPON=f.REDCOUPON,e.GREYCOUPON=f.GREYCOUPON,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&_(e,t)}(t,e),function(e,t,n){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"getTime",get:function(){return function(e){return"".concat((0,u.dayjs)(e.activeTime).format("YYYY.MM.DD"),"-").concat((0,u.dayjs)(e.expiryTime).format("YYYY.MM.DD"))}}},{key:"getUselessDesc",get:function(){return function(e){if(!e.extraContent.MK_DISABLE_REASON)return"该券不可在当前场景使用";switch(e.extraContent.MK_DISABLE_REASON){case"PREVIEW_ACTIVE_TIME_NOT_MATCH":return"不在该券的使用时间范围内";case"PREVIEW_ORDER_AMOUNT_NOT_MATCH":return"订单金额未达到使用门槛";case"PREVIEW_RULE_NOT_MATCH":case"PREVIEW_BUINESS_NOT_MATCH":case"PREVIEW_PAY_NOT_MATCH":case"PREVIEW_DEFRAY_LOCKED_NOT_MATCH":case"PREVIEW_DEFRAY_USED_NOT_MATCH":case"PREVIEW_EXPIRED_NOT_MATCH":default:return"该券不可在当前场景使用"}}}}]),t}(i.default);(0,c.__decorate)([(0,a.Prop)({required:!0})],m.prototype,"item",void 0),(0,c.__decorate)([(0,a.Prop)({default:!1})],m.prototype,"checked",void 0),(0,c.__decorate)([(0,a.Prop)({default:!0})],m.prototype,"useable",void 0),m=(0,c.__decorate)([a.Component],m),n.default=m},"5b01":function(e,t,n){},6365:function(e,t,n){n.r(t);var o=n("04ae"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);t.default=r.a},9249:function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){return o}));var o={uIcon:function(){return n.e("node-modules/uview-ui/components/u-icon/u-icon").then(n.bind(null,"f86b"))}},r=function(){var e=this,t=(e.$createElement,e._self._c,e.getTime(e.item)),n=e.useable&&e.item.awardDesc||e.useable?null:e.getUselessDesc(e.item);e.$mp.data=Object.assign({},{$root:{m0:t,m1:n}})},c=[]},b13d:function(e,t,n){n.r(t);var o=n("9249"),r=n("6365");for(var c in r)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(c);n("d913");var u=n("f0c5"),i=Object(u.a)(r.default,o.b,o.c,!1,null,"cfe0a118",null,!1,o.a,void 0);t.default=i.exports},d913:function(e,t,n){var o=n("5b01");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Confirm/components/CouponItem-create-component",{"packageStore/Confirm/components/CouponItem-create-component":function(e,t,n){n("543d").createComponent(n("b13d"))}},[["packageStore/Confirm/components/CouponItem-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Confirm/components/CouponItem.js'});require("packageStore/Confirm/components/CouponItem.js");$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-079a0874'])
Z([3,'sIndex'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'shopId'])
Z([3,'order-info-box data-v-079a0874'])
Z([3,'order-info data-v-079a0874'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isVirtual']]],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'receiveNotMatch']]])
Z([[2,'!'],[[7],[3,'isVirtual']]])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'g0']],[1,0]])
Z([3,'__e'])
Z([3,'discount-item1 data-v-079a0874'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showShopCoupons']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'sIndex']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'settlement.shops']],[1,'shopId']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'shopId']]]]]]]]]]]]]]]])
Z([3,'discount-info-box flex-items data-v-079a0874'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'currentCoupon']],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'currentCoupon']],[3,'couponType']],[1,1]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'currentCoupon']],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'currentCoupon']],[3,'couponType']],[1,2]]])
Z([3,'submit-extra data-v-079a0874'])
Z([[6],[[7],[3,'userInfo']],[3,'mobile']])
Z([[2,'!'],[[7],[3,'goodType']]])
Z(z[8])
Z([[2,'!=='],[[6],[[7],[3,'trainDetailNew']],[3,'classifyAttribute']],[1,0]])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'prebookNotes']])
Z([3,'19fd1d11-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./packageStore/Confirm/components/Detail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var lOD=_n('view')
_rz(z,lOD,'class',0,e,s,gg)
var tQD=_v()
_(lOD,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_n('view')
_rz(z,fWD,'class',5,oTD,bSD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',6,oTD,bSD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,7,oTD,bSD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,8,oTD,bSD,gg)){c1D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,hYD)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,9,oTD,bSD,gg)){cXD.wxVkey=1
var o2D=_mz(z,'view',['bindtap',10,'class',1,'data-event-opts',2],[],oTD,bSD,gg)
var l3D=_n('view')
_rz(z,l3D,'class',13,oTD,bSD,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,14,oTD,bSD,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,15,oTD,bSD,gg)){t5D.wxVkey=1
}
a4D.wxXCkey=1
t5D.wxXCkey=1
_(o2D,l3D)
_(cXD,o2D)
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,3,eRD,e,s,gg,tQD,'item','sIndex','shopId')
var e6D=_n('view')
_rz(z,e6D,'class',16,e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,17,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,18,e,s,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
_(lOD,e6D)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,19,e,s,gg)){aPD.wxVkey=1
}
else{aPD.wxVkey=2
var x9D=_v()
_(aPD,x9D)
if(_oz(z,20,e,s,gg)){x9D.wxVkey=1
var o0D=_mz(z,'mp-html',['bind:__l',21,'class',1,'content',2,'vueId',3],[],e,s,gg)
_(x9D,o0D)
}
x9D.wxXCkey=1
x9D.wxXCkey=3
}
aPD.wxXCkey=1
aPD.wxXCkey=3
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Confirm/components/Detail.wxml'] = [$gwx0_XC_7, './packageStore/Confirm/components/Detail.wxml'];else __wxAppCode__['packageStore/Confirm/components/Detail.wxml'] = $gwx0_XC_7( './packageStore/Confirm/components/Detail.wxml' );
	;__wxRoute = "packageStore/Confirm/components/Detail";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Confirm/components/Detail.js";define("packageStore/Confirm/components/Detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Confirm/components/Detail"],{1591:function(t,e,r){r.r(e);var n=r("d74f"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},"305c":function(t,e,r){},"6c8c":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={mpHtml:function(){return Promise.all([r.e("common/vendor"),r.e("node-modules/mp-html/dist/uni-app/components/mp-html/mp-html")]).then(r.bind(null,"5e90"))}},o=function(){var t=this,e=(t.$createElement,t._self._c,t.__map(t.settlement.shops,(function(e,r){return{$orig:t.__get_orig(e),g0:e.shopCoupons.length,g1:!t.goodType&&e.totalAfterDiscount>0?(parseFloat(e.totalAfterDiscount)+parseFloat(e.distribution.distributionPrice||0)).toFixed(2):null}}))),r=t.goodType||t.checkedCoupon?null:t.couponsList.length,n=t.goodType||t.checkedCoupon||r<1?null:t.couponsList.length;t.$mp.data=Object.assign({},{$root:{l0:e,g2:r,g3:n}})},i=[]},"88b0":function(t,e,r){r.r(e);var n=r("6c8c"),o=r("1591");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("e01e");var a=r("f0c5"),c=Object(a.a)(o.default,n.b,n.c,!1,null,"079a0874",null,!1,n.a,void 0);e.default=c.exports},d74f:function(e,r,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=n("60a3"),c=n("0b42"),u=n("4bb5");function l(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */l=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function p(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{p({},"")}catch(t){p=function(t,e,r){return t[e]=r}}function s(t,e,r,n){var o=e&&e.prototype instanceof g?e:g,a=Object.create(o.prototype),c=new T(n||[]);return i(a,"_invoke",{value:S(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=s;var y="suspendedStart",d="executing",v="completed",m={};function g(){}function b(){}function w(){}var _={};p(_,c,(function(){return this}));var O=Object.getPrototypeOf,j=O&&O(O(N([])));j&&j!==r&&n.call(j,c)&&(_=j);var E=w.prototype=g.prototype=Object.create(_);function x(t){["next","throw","return"].forEach((function(e){p(t,e,(function(t){return this._invoke(e,t)}))}))}function L(t,e){function r(i,a,c,u){var l=h(t[i],t,a);if("throw"!==l.type){var f=l.arg,p=f.value;return p&&"object"==o(p)&&n.call(p,"__await")?e.resolve(p.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(p).then((function(t){f.value=t,c(f)}),(function(t){return r("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function S(e,r,n){var o=y;return function(i,a){if(o===d)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var c=n.delegate;if(c){var u=k(c,n);if(u){if(u===m)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===y)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=d;var l=h(e,r,n);if("normal"===l.type){if(o=n.done?v:"suspendedYield",l.arg===m)continue;return{value:l.arg,done:n.done}}"throw"===l.type&&(o=v,n.method="throw",n.arg=l.arg)}}}function k(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,k(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=h(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function P(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function C(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function T(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(P,this),this.reset(!0)}function N(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return b.prototype=w,i(E,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:b,configurable:!0}),b.displayName=p(w,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,p(t,f,"GeneratorFunction")),t.prototype=Object.create(E),t},e.awrap=function(t){return{__await:t}},x(L.prototype),p(L.prototype,u,(function(){return this})),e.AsyncIterator=L,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new L(s(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(E),p(E,f,"Generator"),p(E,c,(function(){return this})),p(E,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=N,T.prototype={constructor:T,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(C),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),l=n.call(a,"finallyLoc");if(u&&l){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!l)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),C(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;C(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:N(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function f(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,s(n.key),n)}}function s(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function h(t,e,r){return e=y(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],y(t).constructor):e.apply(t,r))}function y(t){return(y=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function d(t,e){return(d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var v=(0,u.namespace)("auth"),m=(0,u.namespace)("train"),g=function(t){function e(){var t;return f(this,e),(t=h(this,e,arguments)).STOREICON=c.STOREICON,t.GRAYBIGARROW=c.GRAYBIGARROW,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}(e,t),function(t,e,r){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"mounted",value:function(){return(0,i.__awaiter)(this,void 0,void 0,l().mark((function t(){return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.prebookNotes=this.trainDetailNew.prebookNotes;case 1:case"end":return t.stop()}}),t,this)})))}},{key:"showShopCoupons",value:function(t,e){return t.shopCoupons.length>0?{shopCouponslist:t,shopIndex:e}:{shopCouponslist:{shopCoupons:[]}}}},{key:"showDiscount",value:function(){}}]),e}(a.Vue);(0,i.__decorate)([m.State("trainDetailNew")],g.prototype,"trainDetailNew",void 0),(0,i.__decorate)([(0,a.Prop)({type:Object})],g.prototype,"settlement",void 0),(0,i.__decorate)([(0,a.Prop)({type:Object})],g.prototype,"promotionInfoDTO",void 0),(0,i.__decorate)([(0,a.Prop)({type:Array,default:[]})],g.prototype,"couponsList",void 0),(0,i.__decorate)([(0,a.Prop)({type:Object})],g.prototype,"checkedCoupon",void 0),(0,i.__decorate)([(0,a.Prop)({type:Boolean,default:!1})],g.prototype,"isVirtual",void 0),(0,i.__decorate)([(0,a.Prop)({type:String})],g.prototype,"goodType",void 0),(0,i.__decorate)([v.State("userInfo")],g.prototype,"userInfo",void 0),(0,i.__decorate)([(0,a.Emit)()],g.prototype,"showShopCoupons",null),(0,i.__decorate)([(0,a.Emit)()],g.prototype,"showDiscount",null),g=(0,i.__decorate)([(0,a.Component)({filters:{clip2Decimal:function(t){return null==t?"0.00":(parseInt((100*t).toString())/100).toFixed(2)}}})],g),r.default=g},e01e:function(t,e,r){var n=r("305c");r.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Confirm/components/Detail-create-component",{"packageStore/Confirm/components/Detail-create-component":function(t,e,r){r("543d").createComponent(r("88b0"))}},[["packageStore/Confirm/components/Detail-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Confirm/components/Detail.js'});require("packageStore/Confirm/components/Detail.js");$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([1,16])
Z([3,'data-v-90458816'])
Z([1,false])
Z([3,'bottom'])
Z([[7],[3,'isShowDiscount']])
Z([3,'036dc08f-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'coupon-main data-v-90458816'])
Z([3,'#333333'])
Z([3,'34rpx'])
Z(z[0])
Z([3,'__e'])
Z([3,'data-v-90458816 vue-ref'])
Z([3,'#999999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'tabChange']]]]]]]]])
Z([3,'vtabs'])
Z([3,'name'])
Z([3,'30rpx'])
Z([3,'#ea364c'])
Z([3,'8rpx'])
Z([1,15])
Z([[7],[3,'tabs']])
Z([[7],[3,'tabCurrent']])
Z([[2,'+'],[[2,'+'],[1,'036dc08f-2'],[1,',']],[1,'036dc08f-1']])
Z(z[12])
Z([3,'coupon-swiper-content data-v-90458816'])
Z([[7],[3,'swiperCurrent']])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'swiperChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z(z[2])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'enableFlowList']])
Z(z[32])
Z(z[12])
Z([3,'coupon-item data-v-90458816'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'couponItemTap']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'enableFlowList']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z(z[0])
Z([[2,'&&'],[[7],[3,'checkedCoupon']],[[2,'==='],[[6],[[7],[3,'checkedCoupon']],[3,'flowId']],[[6],[[7],[3,'item']],[3,'flowId']]]])
Z(z[2])
Z([[7],[3,'item']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'036dc08f-3-'],[[7],[3,'inx']]],[1,',']],[1,'036dc08f-1']])
Z(z[2])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z(z[32])
Z(z[33])
Z([[7],[3,'unableFlowList']])
Z(z[32])
Z(z[0])
Z(z[40])
Z(z[2])
Z(z[42])
Z(z[3])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'036dc08f-4-'],[[7],[3,'inx']]],[1,',']],[1,'036dc08f-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./packageStore/Confirm/components/DiscountPopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var cBE=_mz(z,'u-popup',['bind:__l',0,'borderRadius',1,'class',1,'maskCloseAble',2,'mode',3,'value',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var hCE=_n('view')
_rz(z,hCE,'class',8,e,s,gg)
var oDE=_mz(z,'v-tabs',['activeColor',9,'activeFontSize',1,'bind:__l',2,'bind:change',3,'class',4,'color',5,'data-event-opts',6,'data-ref',7,'field',8,'fontSize',9,'lineColor',10,'lineHeight',11,'lineWid',12,'tabs',13,'value',14,'vueId',15],[],e,s,gg)
_(hCE,oDE)
var cEE=_mz(z,'swiper',['bindchange',25,'class',1,'current',2,'data-event-opts',3,'disableTouch',4],[],e,s,gg)
var oFE=_n('swiper-item')
_rz(z,oFE,'class',30,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,31,e,s,gg)){lGE.wxVkey=1
var aHE=_v()
_(lGE,aHE)
var tIE=function(bKE,eJE,oLE,gg){
var oNE=_mz(z,'view',['bindtap',36,'class',1,'data-event-opts',2],[],bKE,eJE,gg)
var fOE=_mz(z,'coupon-item',['bind:__l',39,'checked',1,'class',2,'item',3,'vueId',4],[],bKE,eJE,gg)
_(oNE,fOE)
_(oLE,oNE)
return oLE
}
aHE.wxXCkey=4
_2z(z,34,tIE,e,s,gg,aHE,'item','inx','inx')
}
else{lGE.wxVkey=2
}
lGE.wxXCkey=1
lGE.wxXCkey=3
_(cEE,oFE)
var cPE=_n('swiper-item')
_rz(z,cPE,'class',44,e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,45,e,s,gg)){hQE.wxVkey=1
var oRE=_v()
_(hQE,oRE)
var cSE=function(lUE,oTE,aVE,gg){
var eXE=_mz(z,'coupon-item',['bind:__l',50,'checked',1,'class',2,'item',3,'useable',4,'vueId',5],[],lUE,oTE,gg)
_(aVE,eXE)
return aVE
}
oRE.wxXCkey=4
_2z(z,48,cSE,e,s,gg,oRE,'item','inx','inx')
}
else{hQE.wxVkey=2
}
hQE.wxXCkey=1
hQE.wxXCkey=3
_(cEE,cPE)
_(hCE,cEE)
_(cBE,hCE)
_(r,cBE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Confirm/components/DiscountPopup.wxml'] = [$gwx0_XC_8, './packageStore/Confirm/components/DiscountPopup.wxml'];else __wxAppCode__['packageStore/Confirm/components/DiscountPopup.wxml'] = $gwx0_XC_8( './packageStore/Confirm/components/DiscountPopup.wxml' );
	;__wxRoute = "packageStore/Confirm/components/DiscountPopup";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Confirm/components/DiscountPopup.js";define("packageStore/Confirm/components/DiscountPopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Confirm/components/DiscountPopup"],{"2c87":function(e,t,n){var o=n("3591");n.n(o).a},3591:function(e,t,n){},"5bff":function(e,t,n){n.r(t);var o=n("9a0e"),r=n("94ce");for(var u in r)["default"].indexOf(u)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(u);n("2c87");var c=n("f0c5"),i=Object(c.a)(r.default,o.b,o.c,!1,null,"90458816",null,!1,o.a,void 0);t.default=i.exports},"5f92":function(t,n,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var u=o("9ab4"),c=o("60a3"),i=o("0b42");function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,f(o.key),o)}}function f(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function l(e,t,n){return t=s(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],s(e).constructor):t.apply(e,n))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var d=function(e){function t(){var e;return a(this,t),(e=l(this,t,arguments)).STORECLOSEICON=i.STORECLOSEICON,e.SELECTEDICON=i.SELECTEDICON,e.NOSEECLTEDICON=i.NOSEECLTEDICON,e.DISCOUNT_BG=i.DISCOUNT_BG,e.tabs=[{name:"可用优惠券"},{name:"不可用优惠券"}],e.swiperCurrent=0,e.tabCurrent=0,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(t,e),function(e,t,n){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"setTabPos",value:function(e){var t=this;e&&this.$nextTick((function(){t.$refs.vtabs.getTabItemWidth()}))}},{key:"getDate",value:function(e){return e?e.split(" ")[0]:""}},{key:"close",value:function(){return!1}},{key:"couponItemTap",value:function(e){this.checkedCoupon&&this.checkedCoupon.flowId===e.flowId?this.$emit("couponItemTap",null):this.$emit("couponItemTap",e)}},{key:"tabChange",value:function(e){this.swiperCurrent=e,this.tabCurrent=e}},{key:"swiperChange",value:function(e){var t=e.target.current;this.tabCurrent=t}},{key:"submit",value:function(){this.checkedCoupon&&this.close()}}]),t}(c.Vue);(0,u.__decorate)([(0,c.Prop)({type:Boolean})],d.prototype,"isShowDiscount",void 0),(0,u.__decorate)([(0,c.Prop)({type:Array})],d.prototype,"enableFlowList",void 0),(0,u.__decorate)([(0,c.Prop)({type:Array})],d.prototype,"unableFlowList",void 0),(0,u.__decorate)([(0,c.Prop)()],d.prototype,"checkedCoupon",void 0),(0,u.__decorate)([(0,c.Watch)("isShowDiscount")],d.prototype,"setTabPos",null),(0,u.__decorate)([(0,c.Emit)("update:is-show-discount")],d.prototype,"close",null),d=(0,u.__decorate)([(0,c.Component)({components:{VTabs:function(){o.e("components/VTabs/VTabs").then(function(){return resolve(o("cd10"))}.bind(null,o)).catch(o.oe)},CouponItem:function(){o.e("packageStore/Confirm/components/CouponItem").then(function(){return resolve(o("b13d"))}.bind(null,o)).catch(o.oe)}}})],d),n.default=d},"94ce":function(e,t,n){n.r(t);var o=n("5f92"),r=n.n(o);for(var u in o)["default"].indexOf(u)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(u);t.default=r.a},"9a0e":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return u})),n.d(t,"a",(function(){return o}));var o={uPopup:function(){return n.e("node-modules/uview-ui/components/u-popup/u-popup").then(n.bind(null,"df25"))},VTabs:function(){return n.e("components/VTabs/VTabs").then(n.bind(null,"cd10"))},CouponItem:function(){return n.e("components/CouponItem/CouponItem").then(n.bind(null,"abe7"))}},r=function(){var e=this,t=(e.$createElement,e._self._c,e.enableFlowList.length),n=e.unableFlowList.length;e.$mp.data=Object.assign({},{$root:{g0:t,g1:n}})},u=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Confirm/components/DiscountPopup-create-component",{"packageStore/Confirm/components/DiscountPopup-create-component":function(e,t,n){n("543d").createComponent(n("5bff"))}},[["packageStore/Confirm/components/DiscountPopup-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Confirm/components/DiscountPopup.js'});require("packageStore/Confirm/components/DiscountPopup.js");$gwx0_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_9 || [];
function gz$gwx0_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ifShow']])
Z([3,'container data-v-de723e0e'])
Z([3,'__l'])
Z([3,'data-v-de723e0e'])
Z([[6],[[7],[3,'productData']],[3,'images']])
Z([3,'d03678da-1'])
Z([[6],[[7],[3,'productData']],[3,'productId']])
Z(z[2])
Z([3,'__e'])
Z(z[8])
Z(z[3])
Z([[7],[3,'currentSuk']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^showPop']],[[4],[[5],[[4],[[5],[1,'goodsDetailShowClick']]]]]]]],[[4],[[5],[[5],[1,'^appShare']],[[4],[[5],[[4],[[5],[1,'appShare']]]]]]]]])
Z([[7],[3,'goodType']])
Z([[7],[3,'productData']])
Z([[7],[3,'selectedSku']])
Z([3,'d03678da-2'])
Z(z[2])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z(z[8])
Z([[7],[3,'btnType']])
Z([[7],[3,'buyNum']])
Z(z[3])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^updateBuyNum']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_sync']],[[4],[[5],[[5],[[5],[1,'$0']],[1,'buyNum']],[1,'$event']]]],[[4],[[5],[1,'']]]]]]]]]],[[4],[[5],[[5],[1,'^updateBuyNum']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_sync']],[[4],[[5],[[5],[[5],[1,'$0']],[1,'buyNum']],[1,'$event']]]],[[4],[[5],[1,'']]]]]]]]]],[[4],[[5],[[5],[1,'^goodsSelect']],[[4],[[5],[[4],[[5],[1,'nameCodeValueCodeClick']]]]]]]],[[4],[[5],[[5],[1,'^numAdd']],[[4],[[5],[[4],[[5],[1,'numAdd']]]]]]]],[[4],[[5],[[5],[1,'^numSub']],[[4],[[5],[[4],[[5],[1,'numSub']]]]]]]],[[4],[[5],[[5],[1,'^addFast']],[[4],[[5],[[4],[[5],[1,'addFast']]]]]]]]])
Z(z[13])
Z([[7],[3,'ifSkuSelect']])
Z(z[14])
Z([[7],[3,'selectedAttr']])
Z(z[15])
Z([3,'d03678da-3'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'productData']],[3,'videoCover']],[[6],[[7],[3,'productData']],[3,'videoUrl']]],[[7],[3,'showVideo']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_9=true;
var x=['./packageStore/Goods/Index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_9_1()
var oZE=_v()
_(r,oZE)
if(_oz(z,0,e,s,gg)){oZE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',1,e,s,gg)
var c4E=_mz(z,'goods-swiper',['bind:__l',2,'class',1,'list',2,'vueId',3],[],e,s,gg)
_(x1E,c4E)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,6,e,s,gg)){o2E.wxVkey=1
var h5E=_mz(z,'goods-content',['bind:__l',7,'bind:appShare',1,'bind:showPop',2,'class',3,'currentSuk',4,'data-event-opts',5,'goodType',6,'productData',7,'selectedSku',8,'vueId',9],[],e,s,gg)
_(o2E,h5E)
}
var o6E=_mz(z,'goods-select-popup',['bind:__l',17,'bind:addFast',1,'bind:goodsSelect',2,'bind:numAdd',3,'bind:numSub',4,'bind:updateBuyNum',5,'btnType',6,'buyNum',7,'class',8,'data-event-opts',9,'goodType',10,'ifSkuSelect',11,'productData',12,'selectedAttr',13,'selectedSku',14,'vueId',15],[],e,s,gg)
_(x1E,o6E)
var f3E=_v()
_(x1E,f3E)
if(_oz(z,33,e,s,gg)){f3E.wxVkey=1
}
o2E.wxXCkey=1
o2E.wxXCkey=3
f3E.wxXCkey=1
_(oZE,x1E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Goods/Index.wxml'] = [$gwx0_XC_9, './packageStore/Goods/Index.wxml'];else __wxAppCode__['packageStore/Goods/Index.wxml'] = $gwx0_XC_9( './packageStore/Goods/Index.wxml' );
	;__wxRoute = "packageStore/Goods/Index";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Goods/Index.js";define("packageStore/Goods/Index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes"),require("../../@babel/runtime/helpers/Objectvalues");var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Goods/Index"],{4094:function(t,e,r){},"5dab":function(t,e,r){(function(t,e){r("6cdc");var o=function(t){return t&&t.__esModule?t:{default:t}}(r("e265"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(o.default)}).call(this,r("bc2e").default,r("543d").createPage)},"8b9a":function(e,r,o){(function(e){function n(e){return(n="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=o("9ab4"),a=o("60a3"),u=o("b843"),c=o("0b42"),s=o("a5be"),l=o("4bb5"),h=o("780d"),d=o("6022"),p=o("fb34"),f=o("5f16");function y(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */y=function(){return e};var t,e={},r=Object.prototype,o=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",s=a.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function h(t,e,r,o){var n=e&&e.prototype instanceof g?e:g,a=Object.create(n.prototype),u=new E(o||[]);return i(a,"_invoke",{value:N(t,r,u)}),a}function d(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var p="suspendedStart",f="executing",v="completed",m={};function g(){}function b(){}function k(){}var S={};l(S,u,(function(){return this}));var w=Object.getPrototypeOf,I=w&&w(w(j([])));I&&I!==r&&o.call(I,u)&&(S=I);var _=k.prototype=g.prototype=Object.create(S);function T(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function D(t,e){function r(i,a,u,c){var s=d(t[i],t,a);if("throw"!==s.type){var l=s.arg,h=l.value;return h&&"object"==n(h)&&o.call(h,"__await")?e.resolve(h.__await).then((function(t){r("next",t,u,c)}),(function(t){r("throw",t,u,c)})):e.resolve(h).then((function(t){l.value=t,u(l)}),(function(t){return r("throw",t,u,c)}))}c(s.arg)}var a;i(this,"_invoke",{value:function(t,o){function n(){return new e((function(e,n){r(t,o,e,n)}))}return a=a?a.then(n,n):n()}})}function N(e,r,o){var n=p;return function(i,a){if(n===f)throw new Error("Generator is already running");if(n===v){if("throw"===i)throw a;return{value:t,done:!0}}for(o.method=i,o.arg=a;;){var u=o.delegate;if(u){var c=x(u,o);if(c){if(c===m)continue;return c}}if("next"===o.method)o.sent=o._sent=o.arg;else if("throw"===o.method){if(n===p)throw n=v,o.arg;o.dispatchException(o.arg)}else"return"===o.method&&o.abrupt("return",o.arg);n=f;var s=d(e,r,o);if("normal"===s.type){if(n=o.done?v:"suspendedYield",s.arg===m)continue;return{value:s.arg,done:o.done}}"throw"===s.type&&(n=v,o.method="throw",o.arg=s.arg)}}}function x(e,r){var o=r.method,n=e.iterator[o];if(n===t)return r.delegate=null,"throw"===o&&e.iterator.return&&(r.method="return",r.arg=t,x(e,r),"throw"===r.method)||"return"!==o&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+o+"' method")),m;var i=d(n,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function P(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function O(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(P,this),this.reset(!0)}function j(e){if(e||""===e){var r=e[u];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(o.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(n(e)+" is not iterable")}return b.prototype=k,i(_,"constructor",{value:k,configurable:!0}),i(k,"constructor",{value:b,configurable:!0}),b.displayName=l(k,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,k):(t.__proto__=k,l(t,s,"GeneratorFunction")),t.prototype=Object.create(_),t},e.awrap=function(t){return{__await:t}},T(D.prototype),l(D.prototype,c,(function(){return this})),e.AsyncIterator=D,e.async=function(t,r,o,n,i){void 0===i&&(i=Promise);var a=new D(h(t,r,o,n),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},T(_),l(_,s,"Generator"),l(_,u,(function(){return this})),l(_,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var o in e)r.push(o);return r.reverse(),function t(){for(;r.length;){var o=r.pop();if(o in e)return t.value=o,t.done=!1,t}return t.done=!0,t}},e.values=j,E.prototype={constructor:E,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(O),!e)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function n(o,n){return u.type="throw",u.arg=e,r.next=o,n&&(r.method="next",r.arg=t),!!n}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],u=a.completion;if("root"===a.tryLoc)return n("end");if(a.tryLoc<=this.prev){var c=o.call(a,"catchLoc"),s=o.call(a,"finallyLoc");if(c&&s){if(this.prev<a.catchLoc)return n(a.catchLoc,!0);if(this.prev<a.finallyLoc)return n(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return n(a.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return n(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var n=this.tryEntries[r];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),O(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var o=r.completion;if("throw"===o.type){var n=o.arg;O(r)}return n}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,o){return this.delegate={iterator:j(e),resultName:r,nextLoc:o},"next"===this.method&&(this.arg=t),m}},e}function v(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var o,n,i,a,u=[],c=!0,s=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(o=i.call(r)).done)&&(u.push(o.value),u.length!==e);c=!0);}catch(t){s=!0,n=t}finally{try{if(!c&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(s)throw n}}return u}}(t,e)||function(t,e){if(t){if("string"==typeof t)return m(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?m(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function m(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,o=new Array(e);r<e;r++)o[r]=t[r];return o}function g(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function b(t,e){for(var r=0;r<e.length;r++){var o=e[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,k(o.key),o)}}function k(t){var e=function(t,e){if("object"!=n(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var o=r.call(t,e);if("object"!=n(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==n(e)?e:String(e)}function S(t,e,r){return e=w(e),function(t,e){if(e&&("object"===n(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],w(t).constructor):e.apply(t,r))}function w(t){return(w=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function I(t,e){return(I=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var _=(0,l.namespace)("train"),T=(0,l.namespace)("system"),D=(0,l.namespace)("auth"),N=function(t){function r(){var t;return g(this,r),(t=S(this,r,arguments)).RETURNTOP=c.RETURNTOP,t.returnTopFlag=!1,t.productId="",t.skuId="",t.classifyAttribute=0,t.shopId=0,t.productData=null,t.buyNum=1,t.selectedSku={originalPrice:0},t.selectedAttr={},t.btnType=1,t.currentSuk=[],t.ifSkuSelect=!1,t.ifShow=!1,t.WHITESERVICE=c.WHITESERVICE,t.goodType="",t.showVideo=!0,t.count=1e6,t.timeout=null,t.openBuy=!1,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&I(t,e)}(r,t),function(t,e,r){e&&b(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"sharePrice",get:function(){if("exchange"===this.goodType)return"".concat(this.productData.energyPrice,"积分");var t=0;return this.productData&&this.productData.map&&Object.values(this.productData.map).forEach((function(e){t?e.price<t&&(t=e.price):t=e.price})),"¥".concat(t,"起")}},{key:"getDesc",get:function(){return this.productData&&this.productData.onlineTimeStr>(new Date).getTime()?"".concat(this.productData.onlineTime,"开售"):"立即购买"}},{key:"onLoad",value:function(){return(0,i.__awaiter)(this,void 0,void 0,y().mark((function t(){var e=this;return y().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log(this.shopId,this.productId),this.userInfo.shopToken){t.next=4;break}return t.next=4,this.exchangeToken();case 4:(0,s.asyncCheck)((function(){var t;return(null===(t=e.userInfo)||void 0===t?void 0:t.shopToken)||null})).then((function(){return(0,i.__awaiter)(e,void 0,void 0,y().mark((function t(){var e,r,o,n=this;return y().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.queryProductDetail();case 2:if(1!==this.productData.onlineStatus||!this.productData.onlineTimeStr){t.next=11;break}return t.next=5,(0,d.getSystemTimeV20240117)();case 5:e=t.sent,(r=v(e,2))[0],o=r[1],this.count=this.productData.onlineTimeStr-o,this.count>0?(this.openBuy=!1,clearTimeout(this.timeout),this.timeout=setTimeout((function(){console.log("time over"),n.openBuy=!0,n.$forceUpdate()}),this.count)):this.openBuy=!0;case 11:case"end":return t.stop()}}),t,this)})))}));case 5:case"end":return t.stop()}}),t,this)})))}},{key:"onShow",value:function(){return(0,i.__awaiter)(this,void 0,void 0,y().mark((function t(){return y().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.channelTrack("productData.productName","Shop_Goods_Detail_V");case 1:case"end":return t.stop()}}),t,this)})))}},{key:"onUnload",value:function(){this.timeout=null,clearTimeout(this.timeout),this.setSingleState(["trainDetailNew",null])}},{key:"onPageScroll",value:function(t){this.returnTopFlag=t.scrollTop>600}},{key:"timeClick",value:function(){console.log("timeClick"),this.productData&&this.openBuy&&(console.log("timeClick",this.openBuy),this.goodsDetailShowClick(2))}},{key:"goodsDetailShowClick",value:function(t){this.ifSkuSelect=6===t,this.btnType=t,e.$emit("openGoodsSelectPopup"),e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType?(0,h.js_trackEvent)({event:"Shop_Good_Detail_Open",obj:{goodName:this.productData.productName}}):this.biz.trackEvent("Shop_Good_Detail_Open",{goodName:this.productData.productName})}},{key:"selectBySkuId",value:function(t){var e=this;if(t){var r=this.productData.map,o=function(){if(parseInt(r[n].skuId)===parseInt(t)){e.selectedSku=r[n];var o=n.split(",");return e.productData.names.forEach((function(t){for(var r in t.values){var n=t.values[r].valueCode;if(o.includes(n)){e.nameCodeValueCodeClick({name:t.nameCode,value:n,flag:!1});var i={skuText:""};i.skuText="".concat(t.values[r].skuName,":").concat(t.values[r].skuValue),e.currentSuk.push(i),console.log(e.currentSuk,"currentSuk");break}}})),1}};for(var n in r)if(o())break}}},{key:"nameCodeValueCodeClick",value:function(t){var e=this,r=t.name,o=t.value,n=t.flag;if(this.selectedAttr[r]=o,n){var i=[];for(var a in this.selectedAttr)i.push(this.selectedAttr[a]);var u=i.join(","),c=this.productData.map,s=function(){if(u===l){e.selectedSku=c[l];var t=c[l].valueCodes.split(",");e.productData.names.forEach((function(r){for(var o in r.values){var n=r.values[o].valueCode;if(t.includes(n)){e.nameCodeValueCodeClick({name:r.nameCode,value:n,flag:!1});var i={skuText:""};i.skuText="".concat(r.values[o].skuName,":").concat(r.values[o].skuValue),e.currentSuk.push(i);break}}e.currentSuk.shift()}))}};for(var l in c)s()}this.$forceUpdate()}},{key:"queryProductDetail",value:function(){return(0,i.__awaiter)(this,void 0,void 0,y().mark((function t(){var r,o,n,i,a,c=this;return y().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({title:"加载中...",mask:!0}),t.next=3,(0,u.getGoods)({shopId:Number(this.shopId),productId:this.productId,skuId:this.skuId,classifyAttribute:this.classifyAttribute,terminal:1});case 3:if(r=t.sent,o=v(r,2),n=o[0],i=o[1],!n){t.next=10;break}return e.hideLoading(),t.abrupt("return");case 10:for(a in e.hideLoading(),this.productData=i,this.setSingleState(["trainDetailNew",i]),this.productData.map)this.productData.map[a].image||(this.productData.map[a].image=this.productData.images[0]);this.skuId?this.selectBySkuId(this.skuId):this.productData.names.forEach((function(t){c.nameCodeValueCodeClick({name:t.nameCode,value:t.values[0].valueCode,flag:!0})})),this.ifShow=!0;case 16:case"end":return t.stop()}}),t,this)})))}},{key:"numSub",value:function(){this.buyNum>1?this.buyNum-=1:e.showToast({title:"亲！至少一件哦！",icon:"none"})}},{key:"numAdd",value:function(){this.buyNum<this.selectedSku.stockNumber?this.buyNum+=1:e.showToast({title:"库存不足！",icon:"none"})}},{key:"addFast",value:function(t){if(this.selectedSku.stockNumber<1)e.showToast({title:"库存不足",icon:"none"});else if(this.buyNum>this.selectedSku.stockNumber&&0!==this.selectedSku.stockNumber)e.showToast({title:"已超出最大数量限制",icon:"none"});else{var r=[{shopId:"",shopName:"",skus:[{productId:0,skuId:0,productName:"",image:"",price:0,weight:0,number:0,SKU:"",total:0,ifLogistics:1}]}];r[0].shopId=this.productData.shopId,r[0].shopName=this.productData.shopName,r[0].skus[0].productId=this.productData.productId,r[0].skus[0].skuId=this.selectedSku.skuId,r[0].skus[0].productName=this.productData.productName,r[0].skus[0].image=this.selectedSku.image,r[0].skus[0].number=this.buyNum,r[0].skus[0].ifLogistics=this.productData.ifLogistics,1===t?(r[0].skus[0].price=this.selectedSku.originalPrice,r[0].skus[0].total=this.selectedSku.originalPrice*this.buyNum):(r[0].skus[0].price=this.selectedSku.price,r[0].skus[0].total=this.selectedSku.price*this.buyNum),e.setStorageSync("skuItemDTOList",r),e.$emit("closeGoodsSelectPopup");var o=e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType,n=this.currentSuk.map((function(t){return t.skuText})).join(",");o?(0,h.js_trackEvent)({event:"Shop_Good_Detail_Buy",obj:{goodName:this.productData.productName,skuName:n}}):this.biz.trackEvent("Shop_Good_Detail_Buy",{goodName:this.productData.productName,skuName:n}),e.navigateTo({url:"/packageStore/Confirm/Index?goodType=".concat(this.goodType,"&shopId=").concat(this.shopId,"&productId=").concat(this.productId,"&skuId=").concat(this.selectedSku.skuId,"&classifyAttribute=").concat(this.classifyAttribute)}),this.buyNum=1}}},{key:"appShare",value:function(){(0,h.js_openShareCardPanelNew)({imgUrl:this.productData.images[0],title:this.productData.productName,subTitle:this.sharePrice,miniProgramPath:"/packageStore/Goods/Index?shopId=".concat(this.shopId,"&productId=").concat(this.productId,"&skuId=").concat(this.skuId,"&goodType=").concat(this.goodType),shareType:"miniProgram",bussinessType:"shop",qrCodeUrl:"".concat(p.globalConfig.shareProdUrl,"?path=").concat(encodeURIComponent("/packageStore/Goods/Index?shopId=".concat(this.shopId,"&productId=").concat(this.productId,"&skuId=").concat(this.skuId,"&goodType=").concat(this.goodType)))})}},{key:"onShareAppMessage",value:function(){return(0,i.__awaiter)(this,void 0,void 0,y().mark((function t(){var e;return y().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e={title:this.productData.productName,path:"/packageStore/Goods/Index?shopId=".concat(this.shopId,"&productId=").concat(this.productId,"&skuId=").concat(this.paramSkuId||"","&goodType=").concat(this.goodType),desc:this.sharePrice,imageUrl:this.productData.images[0]},t.abrupt("return",e);case 2:case"end":return t.stop()}}),t,this)})))}},{key:"linkService",value:function(){var t={title:this.productData.productName,note:"¥".concat(this.selectedSku.price),picture:this.productData.images[0],url:"",isShow:1,sendByUser:1},e=Object.assign({bid:this.productData.merchantCode,groupid:this.productData.customerGroupId},this.serviceUserInfo);this.$skip("".concat(p.globalConfig.H5ChannelContactUrl,"?userInfo=").concat(encodeURIComponent(JSON.stringify(e)),"&product=").concat(encodeURIComponent(JSON.stringify(t)),"&t=").concat((new Date).getTime()),"h5_url",{openType:"webview"})}},{key:"linkVideo",value:function(){this.$skip("/packagePages/VideoPage/VideoPage?videoUrl=".concat(this.productData.videoUrl),"inside_mini")}}]),r}(a.Vue);(0,i.__decorate)([_.State("trainDetailNew")],N.prototype,"trainDetailNew",void 0),(0,i.__decorate)([_.Mutation("setSingleState")],N.prototype,"setSingleState",void 0),(0,i.__decorate)([T.State("customerServicePlugin")],N.prototype,"customerServicePlugin",void 0),(0,i.__decorate)([D.State("serviceUserInfo")],N.prototype,"serviceUserInfo",void 0),(0,i.__decorate)([D.State("userInfo")],N.prototype,"userInfo",void 0),(0,i.__decorate)([D.Action("exchangeToken")],N.prototype,"exchangeToken",void 0),(0,i.__decorate)([(0,s.NeedJussAuth)()],N.prototype,"addFast",null),N=(0,i.__decorate)([(0,a.Component)({components:{GoodsSwiper:function(){o.e("packageStore/Goods/components/Swiper").then(function(){return resolve(o("91c2"))}.bind(null,o)).catch(o.oe)},GoodsContent:function(){o.e("packageStore/Goods/components/Content").then(function(){return resolve(o("4c05"))}.bind(null,o)).catch(o.oe)},GoodsSelectPopup:function(){o.e("packageStore/Goods/components/SelectPopup").then(function(){return resolve(o("4b4c"))}.bind(null,o)).catch(o.oe)}},mixins:[f.getOptions,f.trackChannelFrom]})],N),r.default=N}).call(this,o("543d").default)},"95fb":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return n})),r.d(e,"a",(function(){}));var o=function(){var t=this;t.$createElement,t._self._c,t._isMounted||(t.e0=function(e){e.preventDefault(),e.stopPropagation(),t.showVideo=!1})},n=[]},b82e:function(t,e,r){var o=r("4094");r.n(o).a},e265:function(t,e,r){r.r(e);var o=r("95fb"),n=r("f9e9");for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);r("b82e");var a=r("f0c5"),u=Object(a.a)(n.default,o.b,o.c,!1,null,"de723e0e",null,!1,o.a,void 0);e.default=u.exports},f9e9:function(t,e,r){r.r(e);var o=r("8b9a"),n=r.n(o);for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);e.default=n.a}},[["5dab","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/Goods/Index.js'});require("packageStore/Goods/Index.js");$gwx0_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_10 || [];
function gz$gwx0_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'good-container data-v-76eacc6a'])
Z([[4],[[5],[[5],[1,'data-v-76eacc6a']],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'productData']],[3,'classifyAttribute']],[1,1]],[1,''],[1,'title-left']]]])
Z([[7],[3,'isApp']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-76eacc6a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'appShare']]]]]]]]])
Z([[7],[3,'SHAREICON']])
Z([3,'40'])
Z([3,'f5d8ce52-1'])
Z([[2,'!'],[[7],[3,'goodType']]])
Z([3,'price-box data-v-76eacc6a'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'productData']],[3,'classifyAttribute']],[1,1]],[[6],[[7],[3,'minSku']],[3,'originalPrice']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'productData']],[3,'classifyAttribute']],[1,1]],[[6],[[7],[3,'minSku']],[3,'originalPrice']]])
Z([[2,'=='],[[6],[[7],[3,'productData']],[3,'ifLogistics']],[1,1]])
Z([3,'express-box data-v-76eacc6a'])
Z([[2,'&&'],[[6],[[7],[3,'productData']],[3,'receive']],[[6],[[6],[[7],[3,'productData']],[3,'receive']],[3,'receiveAdress']]])
Z([[6],[[7],[3,'productData']],[3,'shopAdress']])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z(z[5])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,1]])
Z([[6],[[6],[[7],[3,'productData']],[3,'applyStoreList']],[1,0]])
Z(z[3])
Z(z[5])
Z([3,'f5d8ce52-2'])
Z([[6],[[7],[3,'$root']],[3,'g2']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g3']],[1,0]])
Z([3,'goods-details-box data-v-76eacc6a'])
Z([3,'#333333'])
Z([3,'34rpx'])
Z(z[3])
Z(z[4])
Z([3,'data-v-76eacc6a vue-ref'])
Z([3,'#999999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'tabChange']]]]]]]]])
Z([3,'vtabs'])
Z([3,'name'])
Z([3,'30rpx'])
Z([3,'#ea364c'])
Z([3,'8rpx'])
Z([1,15])
Z([[6],[[7],[3,'$root']],[3,'m0']])
Z([[7],[3,'tabCurrent']])
Z([3,'f5d8ce52-3'])
Z([3,'goods-details data-v-76eacc6a'])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'$root']],[3,'m1']],[[7],[3,'tabCurrent']]],[3,'name']],[1,'详情']])
Z(z[3])
Z(z[5])
Z([[7],[3,'description']])
Z([3,'f5d8ce52-4'])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'$root']],[3,'m2']],[[7],[3,'tabCurrent']]],[3,'name']],[1,'购买须知']])
Z(z[3])
Z(z[5])
Z([[7],[3,'purchaseNotes']])
Z([3,'f5d8ce52-5'])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'$root']],[3,'m3']],[[7],[3,'tabCurrent']]],[3,'name']],[1,'退改规则']])
Z(z[3])
Z(z[5])
Z([[7],[3,'refundNotes']])
Z([3,'f5d8ce52-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_10=true;
var x=['./packageStore/Goods/components/Content.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_10_1()
var o8E=_n('view')
_rz(z,o8E,'class',0,e,s,gg)
var eBF=_n('view')
_rz(z,eBF,'class',1,e,s,gg)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,2,e,s,gg)){bCF.wxVkey=1
var xEF=_mz(z,'u-icon',['bind:__l',3,'bind:click',1,'class',2,'data-event-opts',3,'name',4,'size',5,'vueId',6],[],e,s,gg)
_(bCF,xEF)
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,10,e,s,gg)){oDF.wxVkey=1
var oFF=_n('view')
_rz(z,oFF,'class',11,e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,12,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(oFF,cHF)
if(_oz(z,13,e,s,gg)){cHF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
_(oDF,oFF)
}
else{oDF.wxVkey=2
}
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
_(o8E,eBF)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,14,e,s,gg)){l9E.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',15,e,s,gg)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,16,e,s,gg)){oJF.wxVkey=1
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,17,e,s,gg)){cKF.wxVkey=1
}
oJF.wxXCkey=1
cKF.wxXCkey=1
_(l9E,hIF)
}
else{l9E.wxVkey=2
var oLF=_v()
_(l9E,oLF)
if(_oz(z,18,e,s,gg)){oLF.wxVkey=1
var lMF=_n('view')
_rz(z,lMF,'class',19,e,s,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,20,e,s,gg)){aNF.wxVkey=1
}
else{aNF.wxVkey=2
var tOF=_mz(z,'shop-locate',['address',21,'bind:__l',1,'class',2,'vueId',3],[],e,s,gg)
_(aNF,tOF)
}
aNF.wxXCkey=1
aNF.wxXCkey=3
_(oLF,lMF)
}
oLF.wxXCkey=1
oLF.wxXCkey=3
}
var a0E=_v()
_(o8E,a0E)
if(_oz(z,25,e,s,gg)){a0E.wxVkey=1
}
var tAF=_v()
_(o8E,tAF)
if(_oz(z,26,e,s,gg)){tAF.wxVkey=1
var ePF=_n('view')
_rz(z,ePF,'class',27,e,s,gg)
var bQF=_mz(z,'v-tabs',['activeColor',28,'activeFontSize',1,'bind:__l',2,'bind:change',3,'class',4,'color',5,'data-event-opts',6,'data-ref',7,'field',8,'fontSize',9,'lineColor',10,'lineHeight',11,'lineWid',12,'tabs',13,'value',14,'vueId',15],[],e,s,gg)
_(ePF,bQF)
var oRF=_n('view')
_rz(z,oRF,'class',44,e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,45,e,s,gg)){xSF.wxVkey=1
var cVF=_mz(z,'mp-html',['bind:__l',46,'class',1,'content',2,'vueId',3],[],e,s,gg)
_(xSF,cVF)
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,50,e,s,gg)){oTF.wxVkey=1
var hWF=_mz(z,'mp-html',['bind:__l',51,'class',1,'content',2,'vueId',3],[],e,s,gg)
_(oTF,hWF)
}
var fUF=_v()
_(oRF,fUF)
if(_oz(z,55,e,s,gg)){fUF.wxVkey=1
var oXF=_mz(z,'mp-html',['bind:__l',56,'class',1,'content',2,'vueId',3],[],e,s,gg)
_(fUF,oXF)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
fUF.wxXCkey=1
fUF.wxXCkey=3
_(ePF,oRF)
_(tAF,ePF)
}
l9E.wxXCkey=1
l9E.wxXCkey=3
a0E.wxXCkey=1
tAF.wxXCkey=1
tAF.wxXCkey=3
_(r,o8E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_10";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Goods/components/Content.wxml'] = [$gwx0_XC_10, './packageStore/Goods/components/Content.wxml'];else __wxAppCode__['packageStore/Goods/components/Content.wxml'] = $gwx0_XC_10( './packageStore/Goods/components/Content.wxml' );
	;__wxRoute = "packageStore/Goods/components/Content";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Goods/components/Content.js";define("packageStore/Goods/components/Content.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Goods/components/Content"],{"3fab":function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=n("60a3"),c=n("0b42"),u=n("a5be");function l(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */l=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",s=a.toStringTag||"@@toStringTag";function p(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{p({},"")}catch(t){p=function(t,e,r){return t[e]=r}}function f(t,e,r,n){var o=e&&e.prototype instanceof g?e:g,a=Object.create(o.prototype),c=new C(n||[]);return i(a,"_invoke",{value:k(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var y="suspendedStart",d="executing",v="completed",m={};function g(){}function b(){}function w(){}var O={};p(O,c,(function(){return this}));var E=Object.getPrototypeOf,_=E&&E(E(N([])));_&&_!==r&&n.call(_,c)&&(O=_);var L=w.prototype=g.prototype=Object.create(O);function S(t){["next","throw","return"].forEach((function(e){p(t,e,(function(t){return this._invoke(e,t)}))}))}function P(t,e){function r(i,a,c,u){var l=h(t[i],t,a);if("throw"!==l.type){var s=l.arg,p=s.value;return p&&"object"==o(p)&&n.call(p,"__await")?e.resolve(p.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(p).then((function(t){s.value=t,c(s)}),(function(t){return r("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function k(e,r,n){var o=y;return function(i,a){if(o===d)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var c=n.delegate;if(c){var u=j(c,n);if(u){if(u===m)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===y)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=d;var l=h(e,r,n);if("normal"===l.type){if(o=n.done?v:"suspendedYield",l.arg===m)continue;return{value:l.arg,done:n.done}}"throw"===l.type&&(o=v,n.method="throw",n.arg=l.arg)}}}function j(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,j(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=h(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function x(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function T(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function C(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(x,this),this.reset(!0)}function N(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return b.prototype=w,i(L,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:b,configurable:!0}),b.displayName=p(w,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,p(t,s,"GeneratorFunction")),t.prototype=Object.create(L),t},e.awrap=function(t){return{__await:t}},S(P.prototype),p(P.prototype,u,(function(){return this})),e.AsyncIterator=P,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new P(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},S(L),p(L,s,"Generator"),p(L,c,(function(){return this})),p(L,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=N,C.prototype={constructor:C,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(T),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),l=n.call(a,"finallyLoc");if(u&&l){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!l)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),T(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;T(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:N(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function s(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function f(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function h(t,e,r){return e=y(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],y(t).constructor):e.apply(t,r))}function y(t){return(y=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function d(t,e){return(d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var v=function(t){function r(){var t;return s(this,r),(t=h(this,r,arguments)).COLLECTACTIVE=c.COLLECTACTIVE,t.COLLECT=c.COLLECT,t.MAPICON=c.MAPICON,t.ARROWICON=c.ARROWICON,t.SHAREICON=c.SHAREICON,t.description="",t.tabCurrent=0,t.tabs=[],t.purchaseNotes="",t.refundNotes="",t.isApp=!1,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}(r,t),function(t,e,r){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"minSku",get:function(){var t=Object.values(this.productData.map).sort((function(t,e){return t.price-e.price})),e=t[t.length-1],r=t[0],n=e.price===r.price;return t.length>1?{originalPrice:t[0].originalPrice,price:t[0].price,mult:!0,sameSkuPrice:n}:{originalPrice:t[0].originalPrice,price:t[0].price}}},{key:"minSkuEnergy",get:function(){var t=Object.values(this.productData.map).sort((function(t,e){return t.price-e.price})),e=t[t.length-1],r=t[0],n=e.energyPrice===r.energyPrice;return t.length>1?{price:t[0].energyPrice,mult:!0,sameSkuPrice:n}:{price:t[0].price}}},{key:"getTabs",get:function(){var t=this;return function(){var e=[],r=t.productData.text&&t.productData.text.length,n=t.productData.purchaseNotes&&t.productData.purchaseNotes.length,o=t.productData.refundNotes&&t.productData.refundNotes.length;return r&&e.push({name:"详情"}),n&&e.push({name:"购买须知"}),o&&e.push({name:"退改规则"}),e}}},{key:"isEntity",get:function(){return console.log(0===this.productData.classifyAttribute),0===this.productData.classifyAttribute}},{key:"mounted",value:function(){return(0,i.__awaiter)(this,void 0,void 0,l().mark((function t(){var r;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType,this.isApp=!!r,this.description=this.productData.text.replace(/<img/gi,'<img style="max-width:100%;height:auto"'),this.purchaseNotes=this.productData.purchaseNotes,this.refundNotes=this.productData.refundNotes;case 5:case"end":return t.stop()}}),t,this)})))}},{key:"showPop",value:function(t){return t}},{key:"isNull",value:function(t){return(0,u.isNullOrEmpty)(t)}},{key:"tabChange",value:function(t){this.tabCurrent=t}},{key:"appShare",value:function(){}}]),r}(a.Vue);(0,i.__decorate)([(0,a.Prop)({type:Object})],v.prototype,"productData",void 0),(0,i.__decorate)([(0,a.Prop)({type:Object})],v.prototype,"selectedSku",void 0),(0,i.__decorate)([(0,a.Prop)({type:Array})],v.prototype,"currentSuk",void 0),(0,i.__decorate)([(0,a.Prop)({type:String})],v.prototype,"goodType",void 0),(0,i.__decorate)([(0,a.Emit)()],v.prototype,"showPop",null),(0,i.__decorate)([(0,a.Emit)()],v.prototype,"appShare",null),v=(0,i.__decorate)([(0,a.Component)({components:{ShopLocate:function(){Promise.all([n.e("common/vendor"),n.e("packageStore/Goods/components/ShopLocate")]).then(function(){return resolve(n("9e52"))}.bind(null,n)).catch(n.oe)}}})],v),r.default=v}).call(this,n("543d").default)},"4c05":function(t,e,r){r.r(e);var n=r("557e"),o=r("b299");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("c0ea");var a=r("f0c5"),c=Object(a.a)(o.default,n.b,n.c,!1,null,"76eacc6a",null,!1,n.a,void 0);e.default=c.exports},"557e":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={uIcon:function(){return r.e("node-modules/uview-ui/components/u-icon/u-icon").then(r.bind(null,"f86b"))},VTabs:function(){return r.e("components/VTabs/VTabs").then(r.bind(null,"cd10"))},mpHtml:function(){return Promise.all([r.e("common/vendor"),r.e("node-modules/mp-html/dist/uni-app/components/mp-html/mp-html")]).then(r.bind(null,"5e90"))}},o=function(){var t=this,e=(t.$createElement,t._self._c,1!=t.productData.ifLogistics?!t.isEntity&&t.productData.applyStoreList.length>0:null),r=1!=t.productData.ifLogistics&&e?t.productData.applyStoreList.length:null,n=t.isEntity&&t.currentSuk&&t.currentSuk.length>0,o=t.getTabs().length,i=o>0?t.getTabs():null,a=o>0?t.getTabs():null,c=o>0?t.getTabs():null,u=o>0?t.getTabs():null;t.$mp.data=Object.assign({},{$root:{g0:e,g1:r,g2:n,g3:o,m0:i,m1:a,m2:c,m3:u}})},i=[]},7007:function(t,e,r){},b299:function(t,e,r){r.r(e);var n=r("3fab"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},c0ea:function(t,e,r){var n=r("7007");r.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Goods/components/Content-create-component",{"packageStore/Goods/components/Content-create-component":function(t,e,r){r("543d").createComponent(r("4c05"))}},[["packageStore/Goods/components/Content-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Goods/components/Content.js'});require("packageStore/Goods/components/Content.js");$gwx0_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_11 || [];
function gz$gwx0_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'14'])
Z([3,'data-v-74ca68ea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'show']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z([3,'4b9719a0-1'])
Z([[4],[[5],[1,'default']]])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([3,'index'])
Z([3,'attritem'])
Z([[6],[[7],[3,'productData']],[3,'names']])
Z(z[10])
Z(z[3])
Z([[6],[[7],[3,'attritem']],[3,'nameCode']])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_11=true;
var x=['./packageStore/Goods/components/SelectPopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_11_1()
var oZF=_mz(z,'u-popup',['bind:__l',0,'bind:input',1,'borderRadius',1,'class',2,'data-event-opts',3,'mode',4,'value',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,9,e,s,gg)){l1F.wxVkey=1
var a2F=_v()
_(l1F,a2F)
var t3F=function(b5F,e4F,o6F,gg){
var o8F=_n('view')
_rz(z,o8F,'class',14,b5F,e4F,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,15,b5F,e4F,gg)){f9F.wxVkey=1
var c0F=_v()
_(f9F,c0F)
if(_oz(z,16,b5F,e4F,gg)){c0F.wxVkey=1
}
c0F.wxXCkey=1
}
else{f9F.wxVkey=2
}
f9F.wxXCkey=1
_(o6F,o8F)
return o6F
}
a2F.wxXCkey=2
_2z(z,12,t3F,e,s,gg,a2F,'attritem','index','index')
}
l1F.wxXCkey=1
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_11";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Goods/components/SelectPopup.wxml'] = [$gwx0_XC_11, './packageStore/Goods/components/SelectPopup.wxml'];else __wxAppCode__['packageStore/Goods/components/SelectPopup.wxml'] = $gwx0_XC_11( './packageStore/Goods/components/SelectPopup.wxml' );
	;__wxRoute = "packageStore/Goods/components/SelectPopup";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Goods/components/SelectPopup.js";define("packageStore/Goods/components/SelectPopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Goods/components/SelectPopup"],{"037c":function(e,t,o){var n=o("9eb3");o.n(n).a},"1e72":function(e,t,o){o.d(t,"b",(function(){return r})),o.d(t,"c",(function(){return u})),o.d(t,"a",(function(){return n}));var n={uPopup:function(){return o.e("node-modules/uview-ui/components/u-popup/u-popup").then(o.bind(null,"df25"))}},r=function(){var e=this,t=(e.$createElement,e._self._c,e.productData.names&&e.productData.names.length>0);e.$mp.data=Object.assign({},{$root:{g0:t}})},u=[]},"4b4c":function(e,t,o){o.r(t);var n=o("1e72"),r=o("5461");for(var u in r)["default"].indexOf(u)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(u);o("037c");var c=o("f0c5"),a=Object(c.a)(r.default,n.b,n.c,!1,null,"74ca68ea",null,!1,n.a,void 0);t.default=a.exports},5461:function(e,t,o){o.r(t);var n=o("5e55"),r=o.n(n);for(var u in n)["default"].indexOf(u)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(u);t.default=r.a},"5e55":function(t,o,n){(function(t){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var u=n("9ab4"),c=n("60a3"),a=n("a5be");function i(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,l(n.key),n)}}function l(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var n=o.call(e,t);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function f(e,t,o){return t=d(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],d(e).constructor):t.apply(e,o))}function d(e){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function s(e,t){return(s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var y=function(e){function o(){var e;return i(this,o),(e=f(this,o,arguments)).show=!1,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&s(e,t)}(o,e),function(e,t,o){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(o,[{key:"created",value:function(){var e=this;t.$on("openGoodsSelectPopup",(function(){e.show=!0})),t.$on("closeGoodsSelectPopup",(function(){e.show=!1}))}},{key:"destroyed",value:function(){t.$off("openGoodsSelectPopup"),t.$off("closeGoodsSelectPopup")}},{key:"isNull",value:function(e){return(0,a.isNullOrEmpty)(e)}},{key:"nameCodeValueCodeClick",value:function(e,t,o){return{name:e,value:t,flag:o}}},{key:"numSub",value:function(){}},{key:"numAdd",value:function(){}},{key:"addFast",value:function(e){return e}}]),o}(c.Vue);(0,u.__decorate)([(0,c.Prop)({type:Object})],y.prototype,"productData",void 0),(0,u.__decorate)([(0,c.Prop)({type:Object})],y.prototype,"selectedSku",void 0),(0,u.__decorate)([(0,c.Prop)({type:Object})],y.prototype,"selectedAttr",void 0),(0,u.__decorate)([(0,c.Prop)({type:Number})],y.prototype,"buyNum",void 0),(0,u.__decorate)([(0,c.Prop)({type:Boolean})],y.prototype,"ifSkuSelect",void 0),(0,u.__decorate)([(0,c.Prop)({type:String,default:""})],y.prototype,"goodType",void 0),(0,u.__decorate)([(0,c.Emit)("goods-select")],y.prototype,"nameCodeValueCodeClick",null),(0,u.__decorate)([(0,c.Emit)()],y.prototype,"numSub",null),(0,u.__decorate)([(0,c.Emit)()],y.prototype,"numAdd",null),(0,u.__decorate)([(0,c.Emit)()],y.prototype,"addFast",null),y=(0,u.__decorate)([c.Component],y),o.default=y}).call(this,n("543d").default)},"9eb3":function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Goods/components/SelectPopup-create-component",{"packageStore/Goods/components/SelectPopup-create-component":function(e,t,o){o("543d").createComponent(o("4b4c"))}},[["packageStore/Goods/components/SelectPopup-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Goods/components/SelectPopup.js'});require("packageStore/Goods/components/SelectPopup.js");$gwx0_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_12 || [];
function gz$gwx0_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'right data-v-8ebd3cde'])
Z([[6],[[7],[3,'address']],[3,'storePhone']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'address']],[3,'storePhone']],[[6],[[7],[3,'address']],[3,'latitude']]],[[6],[[7],[3,'address']],[3,'longitude']]])
Z([[2,'&&'],[[6],[[7],[3,'address']],[3,'latitude']],[[6],[[7],[3,'address']],[3,'longitude']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_12=true;
var x=['./packageStore/Goods/components/ShopLocate.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_12_1()
var oBG=_n('view')
_rz(z,oBG,'class',0,e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,1,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(oBG,oDG)
if(_oz(z,2,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(oBG,lEG)
if(_oz(z,3,e,s,gg)){lEG.wxVkey=1
}
cCG.wxXCkey=1
oDG.wxXCkey=1
lEG.wxXCkey=1
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Goods/components/ShopLocate.wxml'] = [$gwx0_XC_12, './packageStore/Goods/components/ShopLocate.wxml'];else __wxAppCode__['packageStore/Goods/components/ShopLocate.wxml'] = $gwx0_XC_12( './packageStore/Goods/components/ShopLocate.wxml' );
	;__wxRoute = "packageStore/Goods/components/ShopLocate";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Goods/components/ShopLocate.js";define("packageStore/Goods/components/ShopLocate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Goods/components/ShopLocate"],{"2bc6":function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),u=n("0b42"),f=n("780d");function s(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */s=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function h(t,e,r,n){var o=e&&e.prototype instanceof b?e:b,a=Object.create(o.prototype),c=new G(n||[]);return i(a,"_invoke",{value:S(t,r,c)}),a}function p(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var d="suspendedStart",y="executing",v="completed",m={};function b(){}function g(){}function w(){}var _={};l(_,c,(function(){return this}));var L=Object.getPrototypeOf,O=L&&L(L(T([])));O&&O!==r&&n.call(O,c)&&(_=O);var x=w.prototype=b.prototype=Object.create(_);function E(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function j(t,e){function r(i,a,c,u){var f=p(t[i],t,a);if("throw"!==f.type){var s=f.arg,l=s.value;return l&&"object"==o(l)&&n.call(l,"__await")?e.resolve(l.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(l).then((function(t){s.value=t,c(s)}),(function(t){return r("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function S(e,r,n){var o=d;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var c=n.delegate;if(c){var u=P(c,n);if(u){if(u===m)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===d)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var f=p(e,r,n);if("normal"===f.type){if(o=n.done?v:"suspendedYield",f.arg===m)continue;return{value:f.arg,done:n.done}}"throw"===f.type&&(o=v,n.method="throw",n.arg=f.arg)}}}function P(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,P(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=p(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function k(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function N(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function G(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(k,this),this.reset(!0)}function T(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return g.prototype=w,i(x,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:g,configurable:!0}),g.displayName=l(w,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,l(t,f,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},E(j.prototype),l(j.prototype,u,(function(){return this})),e.AsyncIterator=j,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new j(h(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},E(x),l(x,f,"Generator"),l(x,c,(function(){return this})),l(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=T,G.prototype={constructor:G,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(N),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),f=n.call(a,"finallyLoc");if(u&&f){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!f)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),N(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;N(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:T(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function l(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function h(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,p(n.key),n)}}function p(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function d(t,e,r){return e=y(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],y(t).constructor):e.apply(t,r))}function y(t){return(y=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function v(t,e){return(v=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var m=function(t){function r(){var t;return l(this,r),(t=d(this,r,arguments)).BLACKPHONE=u.BLACKPHONE,t.BLACKPOI=u.BLACKPOI,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&v(t,e)}(r,t),function(t,e,r){e&&h(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"phone",value:function(){return(0,i.__awaiter)(this,void 0,void 0,s().mark((function t(){return s().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,f.makePhoneCall)({phoneNumber:this.address.storePhone});case 2:case"end":return t.stop()}}),t,this)})))}},{key:"guide",value:function(){return(0,i.__awaiter)(this,void 0,void 0,s().mark((function t(){return s().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.getSystemInfoSync().mPaaS&&!e.getSystemInfoSync().platformType){t.next=6;break}return t.next=4,(0,f.js_openMapNavigationEvent)({latitude:"".concat(this.address.latitude),longitude:"".concat(this.address.longitude),place:this.address.storeName});case 4:t.next=8;break;case 6:return t.next=8,(0,f.openLocation)({latitude:parseFloat(this.address.latitude),longitude:parseFloat(this.address.longitude),name:this.address.storeName,address:this.address.address});case 8:case"end":return t.stop()}}),t,this)})))}}]),r}(a.default);(0,i.__decorate)([(0,c.Prop)()],m.prototype,"address",void 0),m=(0,i.__decorate)([(0,c.Component)({})],m),r.default=m}).call(this,n("543d").default)},"8aff":function(t,e,r){r.d(e,"b",(function(){return n})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){}));var n=function(){this.$createElement,this._self._c},o=[]},"9e52":function(t,e,r){r.r(e);var n=r("8aff"),o=r("e332");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("e51ab");var a=r("f0c5"),c=Object(a.a)(o.default,n.b,n.c,!1,null,"8ebd3cde",null,!1,n.a,void 0);e.default=c.exports},e332:function(t,e,r){r.r(e);var n=r("2bc6"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},e51ab:function(t,e,r){var n=r("edd9");r.n(n).a},edd9:function(t,e,r){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Goods/components/ShopLocate-create-component",{"packageStore/Goods/components/ShopLocate-create-component":function(t,e,r){r("543d").createComponent(r("9e52"))}},[["packageStore/Goods/components/ShopLocate-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Goods/components/ShopLocate.js'});require("packageStore/Goods/components/ShopLocate.js");$gwx0_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_13 || [];
function gz$gwx0_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_13=true;
var x=['./packageStore/Goods/components/Swiper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Goods/components/Swiper.wxml'] = [$gwx0_XC_13, './packageStore/Goods/components/Swiper.wxml'];else __wxAppCode__['packageStore/Goods/components/Swiper.wxml'] = $gwx0_XC_13( './packageStore/Goods/components/Swiper.wxml' );
	;__wxRoute = "packageStore/Goods/components/Swiper";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Goods/components/Swiper.js";define("packageStore/Goods/components/Swiper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Goods/components/Swiper"],{"0551":function(t,e,o){o.r(e);var n=o("94040"),r=o.n(n);for(var c in n)["default"].indexOf(c)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(c);e.default=r.a},"588a":function(t,e,o){},"67c3":function(t,e,o){o.d(e,"b",(function(){return n})),o.d(e,"c",(function(){return r})),o.d(e,"a",(function(){}));var n=function(){this.$createElement,this._self._c},r=[]},"91c2":function(t,e,o){o.r(e);var n=o("67c3"),r=o("0551");for(var c in r)["default"].indexOf(c)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(c);o("fb89");var u=o("f0c5"),i=Object(u.a)(r.default,n.b,n.c,!1,null,"12f80318",null,!1,n.a,void 0);e.default=i.exports},94040:function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=n("9ab4"),u=n("60a3");function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function a(t,e,o){return e=f(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],f(t).constructor):e.apply(t,o))}function f(t){return(f=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function p(t,e){return(p=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var l=function(t){function e(){return i(this,e),a(this,e,arguments)}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&p(t,e)}(e,t),function(t,e,o){return Object.defineProperty(t,"prototype",{writable:!1}),t}(e)}(u.Vue);(0,c.__decorate)([(0,u.Prop)({type:Array})],l.prototype,"list",void 0),l=(0,c.__decorate)([u.Component],l),o.default=l},fb89:function(t,e,o){var n=o("588a");o.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/Goods/components/Swiper-create-component",{"packageStore/Goods/components/Swiper-create-component":function(t,e,o){o("543d").createComponent(o("91c2"))}},[["packageStore/Goods/components/Swiper-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/Goods/components/Swiper.js'});require("packageStore/Goods/components/Swiper.js");$gwx0_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_14 || [];
function gz$gwx0_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'right-aside data-v-ab622f16'])
Z([1,true])
Z(z[1])
Z([[2,'!'],[[7],[3,'ifEmpty']]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[4])
Z([3,'__e'])
Z([3,'productItem data-v-ab622f16'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'jumpProductDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'productList']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'loaded']]])
Z([[6],[[7],[3,'item']],[3,'m0']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_14=true;
var x=['./packageStore/List/List.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_14_1()
var eHG=_mz(z,'scroll-view',['class',0,'scrollWithAnimation',1,'scrollY',1],[],e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,3,e,s,gg)){bIG.wxVkey=1
var oJG=_v()
_(bIG,oJG)
var xKG=function(fMG,oLG,cNG,gg){
var oPG=_mz(z,'view',['bindtap',8,'class',1,'data-event-opts',2],[],fMG,oLG,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,11,fMG,oLG,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,12,fMG,oLG,gg)){oRG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(cNG,oPG)
return cNG
}
oJG.wxXCkey=2
_2z(z,6,xKG,e,s,gg,oJG,'item','index','index')
}
else{bIG.wxVkey=2
}
bIG.wxXCkey=1
_(r,eHG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_14";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/List/List.wxml'] = [$gwx0_XC_14, './packageStore/List/List.wxml'];else __wxAppCode__['packageStore/List/List.wxml'] = $gwx0_XC_14( './packageStore/List/List.wxml' );
	;__wxRoute = "packageStore/List/List";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/List/List.js";define("packageStore/List/List.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/List/List"],{3837:function(t,r,e){e.d(r,"b",(function(){return n})),e.d(r,"c",(function(){return o})),e.d(r,"a",(function(){}));var n=function(){var t=this,r=(t.$createElement,t._self._c,t.ifEmpty?null:t.__map(t.productList,(function(r,e){return{$orig:t.__get_orig(r),m0:!t.isNull(r.originalPrice)&&0!==r.originalPrice}})));t.$mp.data=Object.assign({},{$root:{l0:r}})},o=[]},"5b5e":function(t,r,e){},6025:function(t,r,e){(function(t,r){e("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(e("cfab"));t.__webpack_require_UNI_MP_PLUGIN__=e,r(n.default)}).call(this,e("bc2e").default,e("543d").createPage)},"71e3":function(t,r,e){e.r(r);var n=e("8d5d"),o=e.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){e.d(r,t,(function(){return n[t]}))}(i);r.default=o.a},"7ead":function(t,r,e){var n=e("5b5e");e.n(n).a},"8d5d":function(r,e,n){(function(r){function o(r){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(r){return t(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":t(r)})(r)}Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=n("9ab4"),a=n("60a3"),u=n("0b42"),c=n("b843"),f=n("a5be");function l(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */l=function(){return r};var t,r={},e=Object.prototype,n=e.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function s(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{s({},"")}catch(t){s=function(t,r,e){return t[r]=e}}function h(t,r,e,n){var o=r&&r.prototype instanceof b?r:b,a=Object.create(o.prototype),u=new N(n||[]);return i(a,"_invoke",{value:I(t,e,u)}),a}function p(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}r.wrap=h;var d="suspendedStart",y="executing",v="completed",g={};function b(){}function m(){}function w(){}var _={};s(_,u,(function(){return this}));var x=Object.getPrototypeOf,L=x&&x(x(T([])));L&&L!==e&&n.call(L,u)&&(_=L);var O=w.prototype=b.prototype=Object.create(_);function j(t){["next","throw","return"].forEach((function(r){s(t,r,(function(t){return this._invoke(r,t)}))}))}function E(t,r){function e(i,a,u,c){var f=p(t[i],t,a);if("throw"!==f.type){var l=f.arg,s=l.value;return s&&"object"==o(s)&&n.call(s,"__await")?r.resolve(s.__await).then((function(t){e("next",t,u,c)}),(function(t){e("throw",t,u,c)})):r.resolve(s).then((function(t){l.value=t,u(l)}),(function(t){return e("throw",t,u,c)}))}c(f.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new r((function(r,o){e(t,n,r,o)}))}return a=a?a.then(o,o):o()}})}function I(r,e,n){var o=d;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var u=n.delegate;if(u){var c=k(u,n);if(c){if(c===g)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===d)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var f=p(r,e,n);if("normal"===f.type){if(o=n.done?v:"suspendedYield",f.arg===g)continue;return{value:f.arg,done:n.done}}"throw"===f.type&&(o=v,n.method="throw",n.arg=f.arg)}}}function k(r,e){var n=e.method,o=r.iterator[n];if(o===t)return e.delegate=null,"throw"===n&&r.iterator.return&&(e.method="return",e.arg=t,k(r,e),"throw"===e.method)||"return"!==n&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+n+"' method")),g;var i=p(o,r.iterator,e.arg);if("throw"===i.type)return e.method="throw",e.arg=i.arg,e.delegate=null,g;var a=i.arg;return a?a.done?(e[r.resultName]=a.value,e.next=r.nextLoc,"return"!==e.method&&(e.method="next",e.arg=t),e.delegate=null,g):a:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,g)}function S(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function P(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function N(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(S,this),this.reset(!0)}function T(r){if(r||""===r){var e=r[u];if(e)return e.call(r);if("function"==typeof r.next)return r;if(!isNaN(r.length)){var i=-1,a=function e(){for(;++i<r.length;)if(n.call(r,i))return e.value=r[i],e.done=!1,e;return e.value=t,e.done=!0,e};return a.next=a}}throw new TypeError(o(r)+" is not iterable")}return m.prototype=w,i(O,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:m,configurable:!0}),m.displayName=s(w,f,"GeneratorFunction"),r.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===m||"GeneratorFunction"===(r.displayName||r.name))},r.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,s(t,f,"GeneratorFunction")),t.prototype=Object.create(O),t},r.awrap=function(t){return{__await:t}},j(E.prototype),s(E.prototype,c,(function(){return this})),r.AsyncIterator=E,r.async=function(t,e,n,o,i){void 0===i&&(i=Promise);var a=new E(h(t,e,n,o),i);return r.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},j(O),s(O,f,"Generator"),s(O,u,(function(){return this})),s(O,"toString",(function(){return"[object Generator]"})),r.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},r.values=T,N.prototype={constructor:N,reset:function(r){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(P),!r)for(var e in this)"t"===e.charAt(0)&&n.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(r){if(this.done)throw r;var e=this;function o(n,o){return u.type="throw",u.arg=r,e.next=n,o&&(e.method="next",e.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],u=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),f=n.call(a,"finallyLoc");if(c&&f){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!f)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var o=this.tryEntries[e];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,g):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),g},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),P(e),g}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;P(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(r,e,n){return this.delegate={iterator:T(r),resultName:e,nextLoc:n},"next"===this.method&&(this.arg=t),g}},r}function s(t,r){return function(t){if(Array.isArray(t))return t}(t)||function(t,r){var e=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=e){var n,o,i,a,u=[],c=!0,f=!1;try{if(i=(e=e.call(t)).next,0===r){if(Object(e)!==e)return;c=!1}else for(;!(c=(n=i.call(e)).done)&&(u.push(n.value),u.length!==r);c=!0);}catch(t){f=!0,o=t}finally{try{if(!c&&null!=e.return&&(a=e.return(),Object(a)!==a))return}finally{if(f)throw o}}return u}}(t,r)||function(t,r){if(t){if("string"==typeof t)return h(t,r);var e=Object.prototype.toString.call(t).slice(8,-1);return"Object"===e&&t.constructor&&(e=t.constructor.name),"Map"===e||"Set"===e?Array.from(t):"Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e)?h(t,r):void 0}}(t,r)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function h(t,r){(null==r||r>t.length)&&(r=t.length);for(var e=0,n=new Array(r);e<r;e++)n[e]=t[e];return n}function p(t,r){if(!(t instanceof r))throw new TypeError("Cannot call a class as a function")}function d(t,r){for(var e=0;e<r.length;e++){var n=r[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,y(n.key),n)}}function y(t){var r=function(t,r){if("object"!=o(t)||!t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var n=e.call(t,r);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(r)?r:String(r)}function v(t,r,e){return r=g(r),function(t,r){if(r&&("object"===o(r)||"function"==typeof r))return r;if(void 0!==r)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(r,e||[],g(t).constructor):r.apply(t,e))}function g(t){return(g=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function b(t,r){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,r){return t.__proto__=r,t})(t,r)}var m=function(t){function e(){var t;return p(this,e),(t=v(this,e,arguments)).page=1,t.pageSize=100,t.sizeCalcState=!1,t.tabScrollTop=0,t.currentIndex=0,t.currentId=0,t.flist=[],t.slist=[],t.ifEmpty=!1,t.logo=u.LOGO,t.productList=[],t}return function(t,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(r&&r.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),r&&b(t,r)}(e,t),function(t,r,e){r&&d(t.prototype,r),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"onLoad",value:function(t){this.currentId=t.classifyId,this.loadData()}},{key:"loadData",value:function(){return(0,i.__awaiter)(this,void 0,void 0,l().mark((function t(){var e,n,o,i,a=this;return l().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.showLoading({mask:!0,title:"加载中..."}),t.next=3,(0,c.getFirstClassify)();case 3:if(e=t.sent,n=s(e,2),o=n[0],i=n[1],r.hideLoading(),!o){t.next=10;break}return t.abrupt("return");case 10:this.flist=i,this.currentId?this.currentIndex=this.flist.findIndex((function(t){return t.classifyId==a.currentId}))||0:this.currentId=this.flist[0].classifyId,r.hideLoading(),this.getChildCategory(this.currentId);case 14:case"end":return t.stop()}}),t,this)})))}},{key:"isNull",value:function(t){return(0,f.isNullOrEmpty)(t)}},{key:"getChildCategory",value:function(t){return(0,i.__awaiter)(this,void 0,void 0,l().mark((function r(){var e,n,o,i;return l().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,(0,c.getCategoryProducts)({classifyId:t,page:1,pageSize:100});case 2:if(e=r.sent,n=s(e,2),o=n[0],i=n[1],!o){r.next=8;break}return r.abrupt("return");case 8:this.productList=i.list.filter((function(t){return 2!==t.onlineStatus})),0===this.productList.length?this.ifEmpty=!0:this.ifEmpty=!1;case 10:case"end":return r.stop()}}),r,this)})))}},{key:"tabtap",value:function(t,r){this.ifEmpty=!1,this.currentIndex!=r&&(this.currentId=t.classifyId,this.currentIndex=r,this.getChildCategory(this.currentId))}},{key:"jumpProductDetail",value:function(t){r.navigateTo({url:"/packageStore/Goods/Index?shopId=".concat(t.shopId,"&productId=").concat(t.productId,"&skuId=").concat(t.skuId)})}},{key:"imageLoad",value:function(t){this.$set(t,"loaded",!0)}}]),e}(a.Vue);m=(0,i.__decorate)([(0,a.Component)({components:{}})],m),e.default=m}).call(this,n("543d").default)},cfab:function(t,r,e){e.r(r);var n=e("3837"),o=e("71e3");for(var i in o)["default"].indexOf(i)<0&&function(t){e.d(r,t,(function(){return o[t]}))}(i);e("7ead");var a=e("f0c5"),u=Object(a.a)(o.default,n.b,n.c,!1,null,"ab622f16",null,!1,n.a,void 0);r.default=u.exports}},[["6025","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/List/List.js'});require("packageStore/List/List.js");$gwx0_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_15 || [];
function gz$gwx0_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'inx'])
Z([3,'item'])
Z([[2,'||'],[[6],[[7],[3,'trainDetailNew']],[3,'applyStoreList']],[[4],[[5]]]])
Z(z[0])
Z([[7],[3,'item']])
Z([3,'__l'])
Z([3,'data-v-2addae11'])
Z([[2,'+'],[1,'b44d8606-1-'],[[7],[3,'inx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_15=true;
var x=['./packageStore/LocateList/LocateList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_15_1()
var aTG=_v()
_(r,aTG)
var tUG=function(bWG,eVG,oXG,gg){
var oZG=_mz(z,'shop-locate',['address',4,'bind:__l',1,'class',2,'vueId',3],[],bWG,eVG,gg)
_(oXG,oZG)
return oXG
}
aTG.wxXCkey=4
_2z(z,2,tUG,e,s,gg,aTG,'item','inx','inx')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_15";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/LocateList/LocateList.wxml'] = [$gwx0_XC_15, './packageStore/LocateList/LocateList.wxml'];else __wxAppCode__['packageStore/LocateList/LocateList.wxml'] = $gwx0_XC_15( './packageStore/LocateList/LocateList.wxml' );
	;__wxRoute = "packageStore/LocateList/LocateList";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/LocateList/LocateList.js";define("packageStore/LocateList/LocateList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/LocateList/LocateList"],{"04c1":function(t,e,n){(function(t,e){n("6cdc");var o=function(t){return t&&t.__esModule?t:{default:t}}(n("fa8e"));t.__webpack_require_UNI_MP_PLUGIN__=n,e(o.default)}).call(this,n("bc2e").default,n("543d").createPage)},"1a67":function(t,e,n){n.d(e,"b",(function(){return o})),n.d(e,"c",(function(){return r})),n.d(e,"a",(function(){}));var o=function(){this.$createElement,this._self._c},r=[]},"38dc":function(t,e,n){var o=n("475a");n.n(o).a},"475a":function(t,e,n){},cf93:function(t,e,n){n.r(e);var o=n("f908"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(c);e.default=r.a},f908:function(e,n,o){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),u=function(t){return t&&t.__esModule?t:{default:t}}(o("66fd")),i=o("60a3");function a(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e,n){return e=l(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,n||[],l(t).constructor):e.apply(t,n))}function l(t){return(l=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function p(t,e){return(p=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var d=(0,o("4bb5").namespace)("train"),s=function(t){function e(){return a(this,e),f(this,e,arguments)}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&p(t,e)}(e,t),function(t,e,n){return Object.defineProperty(t,"prototype",{writable:!1}),t}(e)}(u.default);(0,c.__decorate)([d.State("trainDetailNew")],s.prototype,"trainDetailNew",void 0),s=(0,c.__decorate)([(0,i.Component)({components:{ShopLocate:function(){Promise.all([o.e("common/vendor"),o.e("packageStore/Goods/components/ShopLocate")]).then(function(){return resolve(o("9e52"))}.bind(null,o)).catch(o.oe)}}})],s),n.default=s},fa8e:function(t,e,n){n.r(e);var o=n("1a67"),r=n("cf93");for(var c in r)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return r[t]}))}(c);n("38dc");var u=n("f0c5"),i=Object(u.a)(r.default,o.b,o.c,!1,null,"2addae11",null,!1,o.a,void 0);e.default=i.exports}},[["04c1","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/LocateList/LocateList.js'});require("packageStore/LocateList/LocateList.js");$gwx0_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_16 || [];
function gz$gwx0_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'ifShow']])
Z([3,'order-detail data-v-3fca8583'])
Z([3,'#fff'])
Z([3,'__l'])
Z([3,'data-v-3fca8583 vue-ref'])
Z([3,'navbar'])
Z([3,'#000'])
Z([3,'订单详情'])
Z([3,'fecbde86-1'])
Z([3,'content data-v-3fca8583'])
Z([3,'order-status-text data-v-3fca8583'])
Z([[2,'!=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,1]])
Z([3,'transparent'])
Z(z[3])
Z([3,'__e'])
Z([3,'data-v-3fca8583'])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^end']],[[4],[[5],[[4],[[5],[1,'refresh']]]]]]]]])
Z([3,'24'])
Z(z[2])
Z([1,false])
Z([[2,'/'],[[6],[[7],[3,'dataList']],[3,'time']],[1,1000]])
Z([3,'fecbde86-2'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z(z[3])
Z(z[15])
Z([[6],[[7],[3,'dataList']],[3,'writeOffCouponList']])
Z([[6],[[7],[3,'dataList']],[3,'useNotes']])
Z([3,'fecbde86-3'])
Z([3,'order-details-info-box data-v-3fca8583'])
Z([[6],[[7],[3,'dataList']],[3,'receiveName']])
Z(z[20])
Z([3,'order-info-box data-v-3fca8583'])
Z([3,'delivery-way-box data-v-3fca8583'])
Z([[2,'!'],[[7],[3,'isVirtual']]])
Z([[2,'!'],[[7],[3,'goodType']]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,2]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,4]]])
Z([3,'way-color data-v-3fca8583'])
Z([[2,'==='],[[7],[3,'goodType']],[1,'exchange']])
Z([[2,'!='],[[6],[[7],[3,'dataList']],[3,'price']],[1,0]])
Z(z[38])
Z([[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,1]])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[38])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'returnType']],[1,1]],[[2,'=='],[[6],[[6],[[7],[3,'dataList']],[3,'moneyReturnList']],[3,'status']],[1,4]]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'returnType']],[1,2]],[[2,'=='],[[6],[[6],[[7],[3,'dataList']],[3,'goodsReturn']],[3,'status']],[1,6]]]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,5]]])
Z(z[15])
Z(z[38])
Z(z[39])
Z(z[38])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z([3,'locate data-v-3fca8583'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g2']],[1,1]])
Z([[6],[[6],[[7],[3,'dataList']],[3,'applyStoreList']],[1,0]])
Z(z[3])
Z(z[15])
Z([3,'fecbde86-4'])
Z([3,'info-box data-v-3fca8583'])
Z([[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,4]]],[[2,'!='],[[6],[[6],[[6],[[7],[3,'dataList']],[3,'skus']],[1,0]],[3,'ifLogistics']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,4]])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,4]]],[[2,'!'],[[7],[3,'isVirtual']]]])
Z([[7],[3,'isShowWuLiu']])
Z(z[15])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g3']],[1,0]])
Z([1,0])
Z(z[3])
Z(z[15])
Z([3,'column'])
Z([[7],[3,'steps']])
Z([3,'fecbde86-5'])
Z([3,'order-details-btn data-v-3fca8583'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,1]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,6]]])
Z(z[41])
Z([[7],[3,'showRefundTab']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,2]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]]],[[2,'!'],[[7],[3,'isVirtual']]]],[[2,'=='],[[6],[[6],[[7],[3,'dataList']],[3,'afterInfo']],[3,'afterType']],[1,2]]],[[2,'=='],[[6],[[6],[[7],[3,'dataList']],[3,'afterInfo']],[3,'afterState']],[1,10]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]],[[7],[3,'isEntity']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,5]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'collageId']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isVirtual']],[[2,'||'],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,3]],[[2,'=='],[[6],[[7],[3,'dataList']],[3,'state']],[1,4]]]],[[6],[[7],[3,'dataList']],[3,'jsVirtualCouponFlowId']]])
Z(z[3])
Z(z[14])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^submit']],[[4],[[5],[[4],[[5],[1,'doCancel']]]]]]]]])
Z([3,'messagePopup'])
Z([3,'fecbde86-6'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_16=true;
var x=['./packageStore/OrderDetail/OrderDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_16_1()
var c2G=_v()
_(r,c2G)
if(_oz(z,0,e,s,gg)){c2G.wxVkey=1
var h3G=_n('view')
_rz(z,h3G,'class',1,e,s,gg)
var o4G=_mz(z,'navbar',['background',2,'bind:__l',1,'class',2,'data-ref',3,'textColor',4,'title',5,'vueId',6],[],e,s,gg)
_(h3G,o4G)
var c5G=_n('view')
_rz(z,c5G,'class',9,e,s,gg)
var t9G=_n('view')
_rz(z,t9G,'class',10,e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,11,e,s,gg)){e0G.wxVkey=1
}
else{e0G.wxVkey=2
var bAH=_mz(z,'u-count-down',['bgColor',12,'bind:__l',1,'bind:end',2,'class',3,'color',4,'data-event-opts',5,'fontSize',6,'separatorColor',7,'showDays',8,'timestamp',9,'vueId',10],[],e,s,gg)
_(e0G,bAH)
}
e0G.wxXCkey=1
e0G.wxXCkey=3
_(c5G,t9G)
var o6G=_v()
_(c5G,o6G)
if(_oz(z,23,e,s,gg)){o6G.wxVkey=1
var oBH=_mz(z,'qr-code',['bind:__l',24,'class',1,'coupon',2,'useNotes',3,'vueId',4],[],e,s,gg)
_(o6G,oBH)
}
var xCH=_n('view')
_rz(z,xCH,'class',29,e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,30,e,s,gg)){oDH.wxVkey=1
var fEH=_v()
_(oDH,fEH)
if(_oz(z,31,e,s,gg)){fEH.wxVkey=1
}
fEH.wxXCkey=1
}
var cFH=_n('view')
_rz(z,cFH,'class',32,e,s,gg)
var oHH=_n('view')
_rz(z,oHH,'class',33,e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,34,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,35,e,s,gg)){oJH.wxVkey=1
}
cIH.wxXCkey=1
oJH.wxXCkey=1
_(cFH,oHH)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,36,e,s,gg)){hGH.wxVkey=1
var lKH=_n('text')
_rz(z,lKH,'class',37,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,38,e,s,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,39,e,s,gg)){tMH.wxVkey=1
var eNH=_v()
_(tMH,eNH)
if(_oz(z,40,e,s,gg)){eNH.wxVkey=1
}
eNH.wxXCkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
_(hGH,lKH)
}
else{hGH.wxVkey=2
var bOH=_v()
_(hGH,bOH)
if(_oz(z,41,e,s,gg)){bOH.wxVkey=1
var oPH=_n('text')
_rz(z,oPH,'class',42,e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,43,e,s,gg)){xQH.wxVkey=1
}
var oRH=_v()
_(oPH,oRH)
if(_oz(z,44,e,s,gg)){oRH.wxVkey=1
var fSH=_v()
_(oRH,fSH)
if(_oz(z,45,e,s,gg)){fSH.wxVkey=1
}
fSH.wxXCkey=1
}
xQH.wxXCkey=1
oRH.wxXCkey=1
_(bOH,oPH)
}
else{bOH.wxVkey=2
var cTH=_v()
_(bOH,cTH)
if(_oz(z,46,e,s,gg)){cTH.wxVkey=1
var hUH=_n('text')
_rz(z,hUH,'class',47,e,s,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,48,e,s,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(hUH,cWH)
if(_oz(z,49,e,s,gg)){cWH.wxVkey=1
var oXH=_v()
_(cWH,oXH)
if(_oz(z,50,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
}
oVH.wxXCkey=1
cWH.wxXCkey=1
_(cTH,hUH)
}
cTH.wxXCkey=1
}
bOH.wxXCkey=1
}
hGH.wxXCkey=1
_(xCH,cFH)
oDH.wxXCkey=1
_(c5G,xCH)
var l7G=_v()
_(c5G,l7G)
if(_oz(z,51,e,s,gg)){l7G.wxVkey=1
var lYH=_n('view')
_rz(z,lYH,'class',52,e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,53,e,s,gg)){aZH.wxVkey=1
}
else{aZH.wxVkey=2
var t1H=_mz(z,'shop-locate',['address',54,'bind:__l',1,'class',2,'vueId',3],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
_(l7G,lYH)
}
var e2H=_n('view')
_rz(z,e2H,'class',58,e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,59,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(e2H,o4H)
if(_oz(z,60,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(e2H,x5H)
if(_oz(z,61,e,s,gg)){x5H.wxVkey=1
}
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
_(c5G,e2H)
var a8G=_v()
_(c5G,a8G)
if(_oz(z,62,e,s,gg)){a8G.wxVkey=1
var o6H=_v()
_(a8G,o6H)
if(_oz(z,63,e,s,gg)){o6H.wxVkey=1
var f7H=_n('view')
_rz(z,f7H,'class',64,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,65,e,s,gg)){c8H.wxVkey=1
var h9H=_mz(z,'uni-steps',['active',66,'bind:__l',1,'class',2,'direction',3,'options',4,'vueId',5],[],e,s,gg)
_(c8H,h9H)
}
else{c8H.wxVkey=2
}
c8H.wxXCkey=1
c8H.wxXCkey=3
_(o6H,f7H)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
}
o6G.wxXCkey=1
o6G.wxXCkey=3
l7G.wxXCkey=1
l7G.wxXCkey=3
a8G.wxXCkey=1
a8G.wxXCkey=3
_(h3G,c5G)
var o0H=_n('view')
_rz(z,o0H,'class',72,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,73,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,74,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(o0H,lCI)
if(_oz(z,75,e,s,gg)){lCI.wxVkey=1
}
var aDI=_v()
_(o0H,aDI)
if(_oz(z,76,e,s,gg)){aDI.wxVkey=1
}
var tEI=_v()
_(o0H,tEI)
if(_oz(z,77,e,s,gg)){tEI.wxVkey=1
}
var eFI=_v()
_(o0H,eFI)
if(_oz(z,78,e,s,gg)){eFI.wxVkey=1
}
var bGI=_v()
_(o0H,bGI)
if(_oz(z,79,e,s,gg)){bGI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
aDI.wxXCkey=1
tEI.wxXCkey=1
eFI.wxXCkey=1
bGI.wxXCkey=1
_(h3G,o0H)
var oHI=_mz(z,'message-popup',['bind:__l',80,'bind:submit',1,'class',2,'data-event-opts',3,'data-ref',4,'vueId',5],[],e,s,gg)
_(h3G,oHI)
_(c2G,h3G)
}
c2G.wxXCkey=1
c2G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_16";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/OrderDetail/OrderDetail.wxml'] = [$gwx0_XC_16, './packageStore/OrderDetail/OrderDetail.wxml'];else __wxAppCode__['packageStore/OrderDetail/OrderDetail.wxml'] = $gwx0_XC_16( './packageStore/OrderDetail/OrderDetail.wxml' );
	;__wxRoute = "packageStore/OrderDetail/OrderDetail";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/OrderDetail/OrderDetail.js";define("packageStore/OrderDetail/OrderDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/OrderDetail/OrderDetail"],{"0896":function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("6b99"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},"3b49":function(t,e,r){r.d(e,"b",(function(){return i})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){return n}));var n={Navbar:function(){return Promise.all([r.e("common/vendor"),r.e("components/Navbar/Navbar")]).then(r.bind(null,"0d5b"))},uCountDown:function(){return r.e("node-modules/uview-ui/components/u-count-down/u-count-down").then(r.bind(null,"e387"))}},i=function(){var t=this,e=(t.$createElement,t._self._c,t.ifShow?t.getOrderStatus(t.dataList):null),r=t.ifShow?t.getOrderStatus(t.dataList):null,n=t.ifShow&&1!==t.dataList.state?t.getOrderStatus(t.dataList).subText||"":null,i=t.ifShow?t.dataList.writeOffCouponList&&t.dataList.writeOffCouponList.length>0:null,o=t.ifShow?0===t.dataList.skus[0].ifLogistics&&!t.isEntity&&t.dataList.applyStoreList.length>0:null,a=t.ifShow&&o?t.dataList.applyStoreList.length:null,s=!t.ifShow||3!=t.dataList.state&&4!=t.dataList.state||t.isVirtual||!t.isShowWuLiu?null:t.steps.length;t.$mp.data=Object.assign({},{$root:{m0:e,m1:r,m2:n,g0:i,g1:o,g2:a,g3:s}})},o=[]},"699b":function(e,r,n){(function(e){function i(e){return(i="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var o=n("9ab4"),a=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),s=n("a5be"),c=n("60a3"),u=n("4bb5"),d=n("a3cc"),f=n("b843"),l=n("0b42"),h=n("6022"),p=n("780d"),y=n("fb34");function v(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */v=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,o=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},s=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",u=a.toStringTag||"@@toStringTag";function d(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{d({},"")}catch(t){d=function(t,e,r){return t[e]=r}}function f(t,e,r,n){var i=e&&e.prototype instanceof m?e:m,a=Object.create(i.prototype),s=new C(n||[]);return o(a,"_invoke",{value:_(t,r,s)}),a}function l(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var h="suspendedStart",p="executing",y="completed",g={};function m(){}function b(){}function w(){}var L={};d(L,s,(function(){return this}));var O=Object.getPrototypeOf,S=O&&O(O(D([])));S&&S!==r&&n.call(S,s)&&(L=S);var I=w.prototype=m.prototype=Object.create(L);function x(t){["next","throw","return"].forEach((function(e){d(t,e,(function(t){return this._invoke(e,t)}))}))}function k(t,e){function r(o,a,s,c){var u=l(t[o],t,a);if("throw"!==u.type){var d=u.arg,f=d.value;return f&&"object"==i(f)&&n.call(f,"__await")?e.resolve(f.__await).then((function(t){r("next",t,s,c)}),(function(t){r("throw",t,s,c)})):e.resolve(f).then((function(t){d.value=t,s(d)}),(function(t){return r("throw",t,s,c)}))}c(u.arg)}var a;o(this,"_invoke",{value:function(t,n){function i(){return new e((function(e,i){r(t,n,e,i)}))}return a=a?a.then(i,i):i()}})}function _(e,r,n){var i=h;return function(o,a){if(i===p)throw new Error("Generator is already running");if(i===y){if("throw"===o)throw a;return{value:t,done:!0}}for(n.method=o,n.arg=a;;){var s=n.delegate;if(s){var c=T(s,n);if(c){if(c===g)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(i===h)throw i=y,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);i=p;var u=l(e,r,n);if("normal"===u.type){if(i=n.done?y:"suspendedYield",u.arg===g)continue;return{value:u.arg,done:n.done}}"throw"===u.type&&(i=y,n.method="throw",n.arg=u.arg)}}}function T(e,r){var n=r.method,i=e.iterator[n];if(i===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,T(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),g;var o=l(i,e.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,g;var a=o.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,g):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,g)}function E(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function R(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function C(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(E,this),this.reset(!0)}function D(e){if(e||""===e){var r=e[s];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var o=-1,a=function r(){for(;++o<e.length;)if(n.call(e,o))return r.value=e[o],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(i(e)+" is not iterable")}return b.prototype=w,o(I,"constructor",{value:w,configurable:!0}),o(w,"constructor",{value:b,configurable:!0}),b.displayName=d(w,u,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,d(t,u,"GeneratorFunction")),t.prototype=Object.create(I),t},e.awrap=function(t){return{__await:t}},x(k.prototype),d(k.prototype,c,(function(){return this})),e.AsyncIterator=k,e.async=function(t,r,n,i,o){void 0===o&&(o=Promise);var a=new k(f(t,r,n,i),o);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(I),d(I,u,"Generator"),d(I,s,(function(){return this})),d(I,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=D,C.prototype={constructor:C,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(R),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function i(n,i){return s.type="throw",s.arg=e,r.next=n,i&&(r.method="next",r.arg=t),!!i}for(var o=this.tryEntries.length-1;o>=0;--o){var a=this.tryEntries[o],s=a.completion;if("root"===a.tryLoc)return i("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),u=n.call(a,"finallyLoc");if(c&&u){if(this.prev<a.catchLoc)return i(a.catchLoc,!0);if(this.prev<a.finallyLoc)return i(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return i(a.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return i(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var i=this.tryEntries[r];if(i.tryLoc<=this.prev&&n.call(i,"finallyLoc")&&this.prev<i.finallyLoc){var o=i;break}}o&&("break"===t||"continue"===t)&&o.tryLoc<=e&&e<=o.finallyLoc&&(o=null);var a=o?o.completion:{};return a.type=t,a.arg=e,o?(this.method="next",this.next=o.finallyLoc,g):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),g},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),R(r),g}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var i=n.arg;R(r)}return i}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:D(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),g}},e}function g(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,i,o,a,s=[],c=!0,u=!1;try{if(o=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=o.call(r)).done)&&(s.push(n.value),s.length!==e);c=!0);}catch(t){u=!0,i=t}finally{try{if(!c&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(u)throw i}}return s}}(t,e)||function(t,e){if(t){if("string"==typeof t)return m(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?m(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function m(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function b(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function w(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,L(n.key),n)}}function L(t){var e=function(t,e){if("object"!=i(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=i(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==i(e)?e:String(e)}function O(t,e,r){return e=S(e),function(t,e){if(e&&("object"===i(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],S(t).constructor):e.apply(t,r))}function S(t){return(S=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function I(t,e){return(I=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var x=(0,u.namespace)("auth"),k=(0,u.namespace)("system"),_=(0,u.namespace)("train"),T=function(t){function r(){var t;return b(this,r),(t=O(this,r,arguments)).payStatus=d.payStatus,t.ORDERCLOCK=l.ORDERCLOCK,t.ORDERCLOSE=l.ORDERCLOSE,t.ORDEROK=l.ORDEROK,t.WHITESERVICE=l.WHITESERVICE,t.canApplyIntervention=!1,t.showRefundTab=!1,t.dataList={jsOrderId:null,createTime:null,orderPrice:0,logisticsPrice:0,discountPrice:0},t.shopRefund="",t.orderId=0,t.active=0,t.steps=[],t.isShowWuLiu=!1,t.hou="00",t.min="00",t.sec="00",t.timeOut=void 0,t.orderRefundList=[],t.item={},t.noticeId=0,t.paymentMode=2,t.showPayTypePopup=!1,t.chargeFee=0,t.totalPrice=0,t.huabeiPeriod=-1,t.fenqiFeeList=[0,0,0],t.chargeFeeList=[0,0,0],t.fenqiDisabledList=[!0,!0,!0],t.huabeiChargeType=1,t.huabeiFeeRateList=[0,0,0],t.alipayInfo={},t.isAllSelect=1,t.serviceURL="",t.corpId="",t.isLoading=!1,t.ifShow=!1,t.remainingTime=null,t.isVirtual=!1,t.isFirst=!0,t.qrCodeImage="",t.goodType="",t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&I(t,e)}(r,t),function(t,e,r){e&&w(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"isEntity",get:function(){return this.dataList&&(0===this.dataList.classifyAttribute||3==this.dataList.classifyAttribute||7==this.dataList.classifyAttribute||6==this.dataList.classifyAttribute)}},{key:"getOrderStatus",get:function(){var t=this;return function(e){if("REFUNDING"==t.shopRefund)return{icon:l.ORDERCLOCK,text:"退款中",subText:"支付系统正在处理中"};if("ORDER_REFUND_PART"==t.shopRefund)return{icon:l.ORDEROK,text:"部分退款",subText:"该笔订单退款，已原路退回"};if("REFUNDED_REJECT"==t.shopRefund)return{icon:l.ORDEROK,text:"退款拒绝",subText:"".concat(e.afterInfo&&e.afterInfo.reason?"拒绝原因：".concat(e.afterInfo.reason):"")};switch(e.state){case 1:return{icon:l.ORDERCLOCK,text:"待支付"};case 2:return{icon:l.ORDERCLOCK,text:"待发货",subText:""};case 3:return t.isEntity?{icon:l.ORDERCLOCK,text:"待收货",subText:"系统在发货7天后会自动确认收货噢~"}:e.writeOffCouponList.length>0&&3===e.writeOffCouponList[0].state?{icon:l.ORDERCLOSE,text:"未使用"}:{icon:l.ORDERCLOCK,text:"待使用"};case 4:return{icon:l.ORDEROK,text:"已完成"};case 5:return!t.isEntity&&e.writeOffCouponList.length>0||t.isEntity&&4===e.afterInfo.afterState?{icon:l.ORDEROK,text:"已退款",subText:"该笔订单退款，已原路退回"}:{icon:l.ORDERCLOSE,text:"已取消"};default:return{icon:l.ORDERCLOSE,text:"已取消"}}}}},{key:"onLoad",value:function(t){this.orderId=t.orderId,this.goodType=t.goodType,this.shopRefund=t.refund,e.getStorageSync("afterapplyItem")&&(this.item=e.getStorageSync("afterapplyItem")),t.noticeId&&(this.noticeId=t.noticeId),this.getDataList(this.orderId),this.Orderrefund()}},{key:"onShow",value:function(){this.isFirst?this.isFirst=!1:(this.getDataList(this.orderId),this.Orderrefund()),this.checkRefundTabInfo(this.orderId)}},{key:"onUnload",value:function(){this.timeOut&&clearTimeout(this.timeOut)}},{key:"checkRefundTabInfo",value:function(t){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function e(){var r,n,i,o;return v().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,f.checkRefundTabInfo)({orderId:t});case 2:r=e.sent,n=g(r,2),i=n[0],o=n[1],i||(this.showRefundTab=o.showRefundTab);case 7:case"end":return e.stop()}}),e,this)})))}},{key:"copy",value:function(){e.setClipboardData({data:this.dataList.jsOrderId,success:function(){e.showToast({title:"复制成功",icon:"none"})}})}},{key:"getDataList",value:function(t){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function e(){var r,n,i,o;return v().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,f.GetOrderDetail)({orderId:t,noticeId:this.noticeId});case 2:r=e.sent,n=g(r,2),i=n[0],o=n[1],i||(this.dateformat(o.time),this.dataList=o,this.dataList.receivePhone=(0,s.hidden)(this.dataList.receivePhone,3,4),this.ifShow=!0,this.getShippingTrace(this.dataList.express,this.dataList.deliverFormid,this.dataList.orderId),1!=this.dataList.state&&6!=this.dataList.state||this.countDown(),this.isVirtual=0===this.dataList.skus[0].ifLogistics,this.setSingleState(["trainDetailNew",o]),this.goodType=0===this.dataList.classifyAttribute||1===this.dataList.classifyAttribute||2===this.dataList.classifyAttribute?"":"exchange");case 7:case"end":return e.stop()}}),e,this)})))}},{key:"timeFormat",value:function(t){return t<10?"0".concat(t):t}},{key:"wuLiuTap",value:function(){this.isShowWuLiu=!this.isShowWuLiu}},{key:"dateformat",value:function(t){var e=Math.floor(t/1e3),r=Math.floor(e/3600%24),n=Math.floor(e/60%60),i=Math.floor(e%60);this.hou="".concat(r),this.min="".concat(n),this.sec="".concat(i),this.remainingTime=e}},{key:"countDown",value:function(){var t=this,e=setTimeout((function(){var r=parseInt(t.hou),n=parseInt(t.min),i=parseInt(t.sec)-1,o=n,a=r;0==a&&0==o&&-1==i?(clearTimeout(e),t.getDataList(t.orderId)):(-1==i&&(i=59,o-=1),-1==o&&(o=59,a-=1),-1==a&&(a=23),t.hou=t.timeFormat(a),t.min=t.timeFormat(o),t.sec=t.timeFormat(i),t.timeOut=e,t.countDown())}),1e3)}},{key:"getShippingTrace",value:function(t,e,r){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function n(){var i,o,a,s,c,u,d;return v().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,(0,f.ShippingTrace)({express:t,deliverFormid:e,orderId:r});case 2:if(i=n.sent,o=g(i,2),a=o[0],s=o[1],!a)for(c=s.length,this.steps=[],u=0;u<c;u++)d=s[u],this.steps.push({title:d.reason,desc:d.time});case 7:case"end":return n.stop()}}),n,this)})))}},{key:"copyExpress",value:function(){e.setClipboardData({data:this.dataList.deliverFormid,success:function(){e.showToast({title:"复制成功",icon:"none"})}})}},{key:"delOrder",value:function(){var t=this;e.showModal({title:"温馨提示",content:"您确定要删除该订单吗？",confirmText:"确定删除",cancelText:"点错了",success:function(e){e.confirm?t.doDel():e.cancel&&console.log("用户点击取消")}})}},{key:"doDel",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){var r;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({mask:!0,title:"提交中..."}),t.next=3,(0,f.DelOrder)({orderId:this.orderId});case 3:r=t.sent,g(r,1)[0]?e.hideLoading():(e.hideLoading(),e.showToast({title:"删除成功"}),setTimeout((function(){e.navigateBack({})}),1500));case 7:case"end":return t.stop()}}),t,this)})))}},{key:"cancelOrder",value:function(){this.$refs.messagePopup.open({type:"cancelOrder",title:"温馨提示",content:"确定要取消该订单吗？",cancelText:"暂不取消",okText:"确认"})}},{key:"doCancel",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){var r,n=this;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({mask:!0,title:"提交中..."}),t.next=3,(0,f.CancelOrder)({orderId:this.orderId});case 3:r=t.sent,g(r,1)[0]?e.hideLoading():(e.hideLoading(),e.showToast({title:"取消成功"}),setTimeout((function(){n.getDataList(n.orderId)}),1500));case 7:case"end":return t.stop()}}),t,this)})))}},{key:"payOrder",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){var r,n,i,o,a,s,c,u,d,l,y;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r={collageId:this.dataList.collageId,money:this.dataList.price,orderId:this.dataList.orderId,type:2},!e.getSystemInfoSync().mPaaS&&!e.getSystemInfoSync().platformType){t.next=17;break}if(3==this.dataList.source){t.next=6;break}return e.showToast({title:"请在下单的小程序上完成支付",icon:"none"}),t.abrupt("return");case 6:if(!this.dataList.unifiedPayOrderId){t.next=14;break}return t.next=9,(0,p.js_pay)({authCode:this.userInfo.authToken,bussinessType:"restaurant",orderState:"PAY_WAIT",orderId:this.dataList.jsOrderId,unifiedPayOrderId:this.dataList.unifiedPayOrderId});case 9:t.sent.data.result?((0,p.js_trackEvent)({event:"PAY_SUCCESS",obj:{category:"商城",name:this.dataList.skus[0].productName,orderId:this.dataList.orderId,alipayUid:this.userInfo.alipayUid,wechatUid:this.userInfo.wechatUid,price:this.dataList.price}}),this.refresh()):e.redirectTo({url:"/packagePages/MyOrder/MyOrder"}),t.next=15;break;case 14:e.showToast({title:"支付失败",icon:"none"});case 15:t.next=37;break;case 17:return n="/packagePages/PaymentSucceed/PaymentSucceed?orderId=".concat(this.orderId,"&type=order&bizType=shop"),t.next=20,(0,f.gotoMiniProgram)(Object.assign(Object.assign({},r),{osType:this.systemInfo.hostName&&"WeChat"===this.systemInfo.hostName?"wechat_mini":"alipay_mini"}));case 20:if(i=t.sent,o=g(i,2),a=o[0],s=o[1],a){t.next=37;break}return c=JSON.parse(s.orderStr),t.next=28,(0,h.getProvider)();case 28:return u=t.sent,c.provider=u,t.next=32,(0,h.requestPay)(Object.assign({},c));case 32:d=t.sent,l=g(d,2),y=l[0],l[1],y?e.redirectTo({url:"/packagePages/MyOrder/MyOrder"}):(this.biz.trackEvent("PAY_SUCCESS",{category:"商城",name:this.dataList.skus[0].productName,orderId:this.dataList.orderId,alipayUid:this.userInfo.alipayUid,wechatUid:this.userInfo.wechatUid,price:this.dataList.price}),e.redirectTo({url:n}));case 37:case"end":return t.stop()}}),t,this)})))}},{key:"refresh",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.getDataList(this.orderId);case 2:return t.next=4,this.Orderrefund();case 4:this.$forceUpdate();case 5:case"end":return t.stop()}}),t,this)})))}},{key:"Orderrefund",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){var e,r,n,i;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,f.refund)({orderId:this.orderId});case 2:if(e=t.sent,r=g(e,2),n=r[0],i=r[1],!n){t.next=8;break}return t.abrupt("return");case 8:this.orderRefundList=i;case 9:case"end":return t.stop()}}),t,this)})))}},{key:"applyMoneyAllTap",value:function(){var t=this;this.dataList.skus.forEach((function(e){e.afterState&&(t.isAllSelect=0)})),this.$skip("/packageStore/Refund/Refund?orderId=".concat(this.orderId,"&sellPriceitem=").concat(this.dataList.price,"&state=").concat(this.dataList.state,"&isAllSelect=").concat(this.isAllSelect),"inside_mini")}},{key:"againCollage",value:function(t,r,n){1!==this.dataList.delFlag?e.navigateTo({url:"/packageStore/Goods/Index?shopId=".concat(r,"&productId=").concat(t,"&skuId=").concat(n).concat("exchange"===this.goodType?"&goodType=exchange":"")}):e.showToast({title:"商品已下架"})}},{key:"confirmReceiptTap",value:function(){var t=this;!this.dataList.afterInfo||1!=this.dataList.afterInfo.afterState&&2!=this.dataList.afterInfo.afterState&&3!=this.dataList.afterInfo.afterState&&10!=this.dataList.afterInfo.afterState?e.showModal({title:"温馨提示",content:"确定您已经收到货物，否则会造成财产损失",confirmText:"确定收到",cancelText:"点错了",success:function(e){return(0,o.__awaiter)(t,void 0,void 0,v().mark((function t(){return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.confirm){t.next=12;break}return t.next=3,this.confirmReceiveGooods();case 3:return t.next=5,this.getDataList(this.orderId);case 5:return t.next=7,this.Orderrefund();case 7:return t.next=9,this.checkRefundTabInfo(this.orderId);case 9:this.$forceUpdate(),t.next=13;break;case 12:e.cancel&&console.log("用户点击取消");case 13:case"end":return t.stop()}}),t,this)})))}}):e.showToast({title:"当前商品正在退款中",icon:"none"})}},{key:"confirmReceiveGooods",value:function(){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function t(){var r;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.showLoading({title:"确认中..."}),t.next=3,(0,f.confirmReceipt)({orderId:this.dataList.orderId});case 3:if(r=t.sent,!g(r,1)[0]){t.next=9;break}return e.hideLoading(),t.abrupt("return");case 9:e.hideLoading(),e.showToast({title:"确认成功"});case 11:case"end":return t.stop()}}),t,this)})))}},{key:"gotoDetails",value:function(t){e.navigateTo({url:"/pages/afterSale/refundDetail?item=".concat(JSON.stringify(t))})}},{key:"gotoDetailshuo",value:function(t){return(0,o.__awaiter)(this,void 0,void 0,v().mark((function r(){var n,i,o,a;return v().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.setStorageSync("itemLogistics",t),r.next=3,(0,f.queryDilever)({afterId:t.afterInfo.afterId});case 3:n=r.sent,i=g(n,2),o=i[0],a=i[1],o?e.showToast({title:"查询物流信息失败",icon:"none"}):a&&0===a.length?e.navigateTo({url:"/packageStore/AfterSale/AddLogistics"}):e.showToast({title:"您已填写物流信息，请等待商家确认收货",icon:"none"});case 8:case"end":return r.stop()}}),r)})))}},{key:"showCode",value:function(){var t="/packagePages/CouponDetail/CouponDetail?flowId=".concat(this.dataList.jsVirtualCouponFlowId.split(",")[0]);e.navigateTo({url:t})}},{key:"linkService",value:function(){var t={title:this.dataList.skus[0].productName,desc:"".concat(this.dataList.skus[0].values.join(" "),"\n").concat(this.dataList.createTime),note:"¥".concat(this.dataList.price),picture:this.dataList.skus[0].image,url:"",isShow:1,sendByUser:1,cardType:1,orderId:this.dataList.jsOrderId},e=Object.assign({bid:this.dataList.merchantCode,groupid:this.dataList.customerGroupId},this.serviceUserInfo);this.$skip("".concat(y.globalConfig.H5ChannelContactUrl,"?userInfo=").concat(encodeURIComponent(JSON.stringify(e)),"&product=").concat(encodeURIComponent(JSON.stringify(t)),"&t=").concat((new Date).getTime()),"h5_url",{openType:"webview"})}}]),r}(a.default);(0,o.__decorate)([x.State("userInfo")],T.prototype,"userInfo",void 0),(0,o.__decorate)([x.State("authToken")],T.prototype,"authToken",void 0),(0,o.__decorate)([k.State("systemInfo")],T.prototype,"systemInfo",void 0),(0,o.__decorate)([k.State("navigateBarHeight")],T.prototype,"navigateBarHeight",void 0),(0,o.__decorate)([_.Mutation("setSingleState")],T.prototype,"setSingleState",void 0),(0,o.__decorate)([k.State("customerServicePlugin")],T.prototype,"customerServicePlugin",void 0),(0,o.__decorate)([x.State("serviceUserInfo")],T.prototype,"serviceUserInfo",void 0),(0,o.__decorate)([(0,s.Throttle)(4e3)],T.prototype,"payOrder",null),T=(0,o.__decorate)([(0,c.Component)({components:{ShopLocate:function(){Promise.all([n.e("common/vendor"),n.e("packageStore/Goods/components/ShopLocate")]).then(function(){return resolve(n("9e52"))}.bind(null,n)).catch(n.oe)},QrCode:function(){Promise.all([n.e("packageStore/common/vendor"),n.e("packageStore/OrderDetail/components/QrCode")]).then(function(){return resolve(n("4340"))}.bind(null,n)).catch(n.oe)},UniSteps:function(){n.e("packageStore/OrderDetail/components/UniSteps").then(function(){return resolve(n("af34"))}.bind(null,n)).catch(n.oe)},MessagePopup:function(){n.e("packageStore/OrderDetail/components/MessagePopup").then(function(){return resolve(n("bfa1"))}.bind(null,n)).catch(n.oe)}},filters:{clip2Decimal:function(t){return null==t?"0.00":(parseInt("".concat(100*t))/100).toFixed(2)}}})],T),r.default=T}).call(this,n("543d").default)},"6b99":function(t,e,r){r.r(e);var n=r("3b49"),i=r("6c21");for(var o in i)["default"].indexOf(o)<0&&function(t){r.d(e,t,(function(){return i[t]}))}(o);r("6d65");var a=r("f0c5"),s=Object(a.a)(i.default,n.b,n.c,!1,null,"3fca8583",null,!1,n.a,void 0);e.default=s.exports},"6c21":function(t,e,r){r.r(e);var n=r("699b"),i=r.n(n);for(var o in n)["default"].indexOf(o)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(o);e.default=i.a},"6d65":function(t,e,r){var n=r("fbd4");r.n(n).a},fbd4:function(t,e,r){}},[["0896","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/OrderDetail/OrderDetail.js'});require("packageStore/OrderDetail/OrderDetail.js");$gwx0_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_17 || [];
function gz$gwx0_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'16'])
Z([3,'data-v-18564cdd'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'popShow']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([1,false])
Z([3,'center'])
Z([[7],[3,'popShow']])
Z([3,'22624e44-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'560rpx'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_17=true;
var x=['./packageStore/OrderDetail/components/MessagePopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_17_1()
var oJI=_mz(z,'u-popup',['bind:__l',0,'bind:input',1,'borderRadius',1,'class',2,'data-event-opts',3,'maskCloseAble',4,'mode',5,'value',6,'vueId',7,'vueSlots',8,'width',9],[],e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,11,e,s,gg)){fKI.wxVkey=1
}
fKI.wxXCkey=1
_(r,oJI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_17";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/OrderDetail/components/MessagePopup.wxml'] = [$gwx0_XC_17, './packageStore/OrderDetail/components/MessagePopup.wxml'];else __wxAppCode__['packageStore/OrderDetail/components/MessagePopup.wxml'] = $gwx0_XC_17( './packageStore/OrderDetail/components/MessagePopup.wxml' );
	;__wxRoute = "packageStore/OrderDetail/components/MessagePopup";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/OrderDetail/components/MessagePopup.js";define("packageStore/OrderDetail/components/MessagePopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/OrderDetail/components/MessagePopup"],{"1cec":function(e,t,n){},"6f82":function(t,n,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),i=function(e){return e&&e.__esModule?e:{default:e}}(o("66fd")),u=o("60a3");function a(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function f(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,p(o.key),o)}}function p(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function l(e,t,n){return t=s(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],s(e).constructor):t.apply(e,n))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var d=function(e){function t(){var e;return a(this,t),(e=l(this,t,arguments)).popShow=!1,e.type="",e.title="",e.content="",e.cancelText="取消",e.okText="确定",e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(t,e),function(e,t,n){t&&f(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"open",value:function(e){this.type=e.type,this.title=e.title,this.content=e.content,this.cancelText=e.cancelText,this.okText=e.okText,this.popShow=!0}},{key:"reset",value:function(){var e=this;setTimeout((function(){e.type="",e.title="",e.content="",e.cancelText="取消",e.okText="确定"}),300)}},{key:"close",value:function(){this.popShow=!1,this.reset()}},{key:"submit",value:function(){this.$emit("submit",this.type),this.popShow=!1,this.reset()}}]),t}(i.default);d=(0,c.__decorate)([(0,u.Component)({})],d),n.default=d},"8c63":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){return o}));var o={uPopup:function(){return n.e("node-modules/uview-ui/components/u-popup/u-popup").then(n.bind(null,"df25"))}},r=function(){this.$createElement,this._self._c},c=[]},"9ede":function(e,t,n){var o=n("1cec");n.n(o).a},a276:function(e,t,n){n.r(t);var o=n("6f82"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);t.default=r.a},bfa1:function(e,t,n){n.r(t);var o=n("8c63"),r=n("a276");for(var c in r)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(c);n("9ede");var i=n("f0c5"),u=Object(i.a)(r.default,o.b,o.c,!1,null,"18564cdd",null,!1,o.a,void 0);t.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/OrderDetail/components/MessagePopup-create-component",{"packageStore/OrderDetail/components/MessagePopup-create-component":function(e,t,n){n("543d").createComponent(n("bfa1"))}},[["packageStore/OrderDetail/components/MessagePopup-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/OrderDetail/components/MessagePopup.js'});require("packageStore/OrderDetail/components/MessagePopup.js");$gwx0_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_18 || [];
function gz$gwx0_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'qrcode data-v-8f99f2e4'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'coupon']],[1,0]],[3,'state']],[1,1]])
Z([[7],[3,'useNotes']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_18=true;
var x=['./packageStore/OrderDetail/components/QrCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_18_1()
var hMI=_n('view')
_rz(z,hMI,'class',0,e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,1,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(hMI,cOI)
if(_oz(z,2,e,s,gg)){cOI.wxVkey=1
}
oNI.wxXCkey=1
cOI.wxXCkey=1
_(r,hMI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_18";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/OrderDetail/components/QrCode.wxml'] = [$gwx0_XC_18, './packageStore/OrderDetail/components/QrCode.wxml'];else __wxAppCode__['packageStore/OrderDetail/components/QrCode.wxml'] = $gwx0_XC_18( './packageStore/OrderDetail/components/QrCode.wxml' );
	;__wxRoute = "packageStore/OrderDetail/components/QrCode";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/OrderDetail/components/QrCode.js";define("packageStore/OrderDetail/components/QrCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/OrderDetail/components/QrCode"],{4340:function(e,t,o){o.r(t);var n=o("fe1b"),r=o("9e22");for(var c in r)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(c);o("9fd8");var i=o("f0c5"),u=Object(i.a)(r.default,n.b,n.c,!1,null,"8f99f2e4",null,!1,n.a,void 0);t.default=u.exports},"5ced":function(e,t,o){},"610b":function(t,o,n){(function(t){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=n("9ab4"),i=p(n("66fd")),u=n("60a3"),a=n("0b42"),f=p(n("d4ac"));function p(e){return e&&e.__esModule?e:{default:e}}function l(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function s(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,d(n.key),n)}}function d(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var n=o.call(e,t);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function b(e,t,o){return t=y(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],y(e).constructor):t.apply(e,o))}function y(e){return(y=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function v(e,t){return(v=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function o(){var e;return l(this,o),(e=b(this,o,arguments)).GUOQI=a.GUOQI,e.SHIYONG=a.SHIYONG,e.SHIXIAO=a.SHIXIAO,e.qrCodeImage="",e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&v(e,t)}(o,e),function(e,t,o){t&&s(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(o,[{key:"rightImg",get:function(){return 2===this.coupon[0].state?a.SHIYONG:3===this.coupon[0].state?a.GUOQI:4===this.coupon[0].state?a.SHIXIAO:""}},{key:"mounted",value:function(){var e=this;this.coupon[0].couponCodeJson&&f.default.toString(this.coupon[0].couponCodeJson,{type:"svg",errorCorrectionLevel:"L",margin:1},(function(o,n){var r="data:image/svg+xml;base64,".concat(t(n).toString("base64"));e.qrCodeImage=r}))}}]),o}(i.default);(0,c.__decorate)([(0,u.Prop)({type:Array})],m.prototype,"coupon",void 0),(0,c.__decorate)([(0,u.Prop)({type:String})],m.prototype,"useNotes",void 0),m=(0,c.__decorate)([u.Component],m),o.default=m}).call(this,n("b639").Buffer)},"9e22":function(e,t,o){o.r(t);var n=o("610b"),r=o.n(n);for(var c in n)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(c);t.default=r.a},"9fd8":function(e,t,o){var n=o("5ced");o.n(n).a},fe1b:function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return r})),o.d(t,"a",(function(){}));var n=function(){var e=this,t=(e.$createElement,e._self._c,e.coupon[0].periodEndTime.slice(0,10));e.$mp.data=Object.assign({},{$root:{g0:t}})},r=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/OrderDetail/components/QrCode-create-component",{"packageStore/OrderDetail/components/QrCode-create-component":function(e,t,o){o("543d").createComponent(o("4340"))}},[["packageStore/OrderDetail/components/QrCode-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/OrderDetail/components/QrCode.js'});require("packageStore/OrderDetail/components/QrCode.js");$gwx0_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_19 || [];
function gz$gwx0_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[0])
Z([[4],[[5],[[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'column']],[1,'uni-steps__column-line-item'],[1,'uni-steps__row-line-item']]]])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'active']]])
Z([3,'__l'])
Z([[7],[3,'activeColor']])
Z([3,'14'])
Z([[7],[3,'activeIcon']])
Z([[2,'+'],[1,'83e5b928-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_19=true;
var x=['./packageStore/OrderDetail/components/UniSteps.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_19_1()
var lQI=_v()
_(r,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_n('view')
_rz(z,xWI,'class',4,eTI,tSI,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,5,eTI,tSI,gg)){oXI.wxVkey=1
var fYI=_mz(z,'u-icon',['bind:__l',6,'color',1,'size',2,'type',3,'vueId',4],[],eTI,tSI,gg)
_(oXI,fYI)
}
else{oXI.wxVkey=2
}
oXI.wxXCkey=1
oXI.wxXCkey=3
_(bUI,xWI)
return bUI
}
lQI.wxXCkey=4
_2z(z,2,aRI,e,s,gg,lQI,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_19";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/OrderDetail/components/UniSteps.wxml'] = [$gwx0_XC_19, './packageStore/OrderDetail/components/UniSteps.wxml'];else __wxAppCode__['packageStore/OrderDetail/components/UniSteps.wxml'] = $gwx0_XC_19( './packageStore/OrderDetail/components/UniSteps.wxml' );
	;__wxRoute = "packageStore/OrderDetail/components/UniSteps";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/OrderDetail/components/UniSteps.js";define("packageStore/OrderDetail/components/UniSteps.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/OrderDetail/components/UniSteps"],{"1a5c":function(e,n,t){var o=t("b4b0");t.n(o).a},"234a":function(e,n,t){t.r(n);var o=t("3e03"),a=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(r);n.default=a.a},"3e03":function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,n.default={name:"UniSteps",props:{direction:{type:String,default:"row"},activeColor:{type:String,default:"#2979FF"},deactiveColor:{type:String,default:"#B7BDC6"},active:{type:Number,default:0},activeIcon:{type:String,default:"checkmark-circle-fill"},options:{type:Array,default:function(){return[]}}},data:function(){return{}}}},"4bb8":function(e,n,t){t.d(n,"b",(function(){return a})),t.d(n,"c",(function(){return r})),t.d(n,"a",(function(){return o}));var o={uIcon:function(){return t.e("node-modules/uview-ui/components/u-icon/u-icon").then(t.bind(null,"f86b"))}},a=function(){var e=this,n=(e.$createElement,e._self._c,e.__map(e.options,(function(n,t){var o=e.__get_orig(n),a=t<e.active&&t!==e.options.length-1;return{$orig:o,g0:a,g1:a?null:e.options.length}})));e.$mp.data=Object.assign({},{$root:{l0:n}})},r=[]},af34:function(e,n,t){t.r(n);var o=t("4bb8"),a=t("234a");for(var r in a)["default"].indexOf(r)<0&&function(e){t.d(n,e,(function(){return a[e]}))}(r);t("1a5c");var c=t("f0c5"),i=Object(c.a)(a.default,o.b,o.c,!1,null,null,null,!1,o.a,void 0);n.default=i.exports},b4b0:function(e,n,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/OrderDetail/components/UniSteps-create-component",{"packageStore/OrderDetail/components/UniSteps-create-component":function(e,n,t){t("543d").createComponent(t("af34"))}},[["packageStore/OrderDetail/components/UniSteps-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/OrderDetail/components/UniSteps.js'});require("packageStore/OrderDetail/components/UniSteps.js");$gwx0_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_20 || [];
function gz$gwx0_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container data-v-14db6830'])
Z([3,'afterSale-select-box data-v-14db6830'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-14db6830'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'nefundNum']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([[6],[[7],[3,'checkRefundInfo']],[3,'maxRefundNum']])
Z([1,1])
Z([[7],[3,'nefundNum']])
Z([3,'58dccf06-1'])
Z(z[3])
Z([3,'item data-v-14db6830'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'refundType']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'=='],[[7],[3,'afterType']],[1,1]])
Z([[2,'=='],[[7],[3,'afterType']],[1,2]])
Z(z[3])
Z(z[11])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'openStatusSelect']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'=='],[[6],[[7],[3,'ReturnMoneyQuery']],[3,'goodsState']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'ReturnMoneyQuery']],[3,'goodsState']],[1,1]])
Z(z[2])
Z(z[3])
Z([3,'14'])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'refundTypeShow']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'bottom'])
Z([[7],[3,'refundTypeShow']])
Z([3,'58dccf06-2'])
Z([[4],[[5],[1,'default']]])
Z([[2,'!='],[[7],[3,'state']],[1,'2']])
Z(z[2])
Z(z[3])
Z(z[22])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'cargoStatusShowFalg']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[25])
Z([[7],[3,'cargoStatusShowFalg']])
Z([3,'58dccf06-3'])
Z(z[28])
Z(z[2])
Z(z[3])
Z(z[22])
Z(z[4])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'reasonShowFalg']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'60%'])
Z(z[25])
Z([[7],[3,'reasonShowFalg']])
Z([3,'58dccf06-4'])
Z(z[28])
Z([3,'80%'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_20=true;
var x=['./packageStore/Refund/Refund.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_20_1()
var h1I=_n('view')
_rz(z,h1I,'class',0,e,s,gg)
var o2I=_n('view')
_rz(z,o2I,'class',1,e,s,gg)
var c3I=_mz(z,'number-box',['bind:__l',2,'bind:input',1,'class',2,'data-event-opts',3,'max',4,'min',5,'value',6,'vueId',7],[],e,s,gg)
_(o2I,c3I)
var o4I=_mz(z,'view',['bindtap',10,'class',1,'data-event-opts',2],[],e,s,gg)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,13,e,s,gg)){l5I.wxVkey=1
}
var a6I=_v()
_(o4I,a6I)
if(_oz(z,14,e,s,gg)){a6I.wxVkey=1
}
l5I.wxXCkey=1
a6I.wxXCkey=1
_(o2I,o4I)
var t7I=_mz(z,'view',['bindtap',15,'class',1,'data-event-opts',2],[],e,s,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,18,e,s,gg)){e8I.wxVkey=1
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,19,e,s,gg)){b9I.wxVkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
_(o2I,t7I)
_(h1I,o2I)
var o0I=_mz(z,'u-popup',['bind:__l',20,'bind:input',1,'borderRadius',2,'class',3,'data-event-opts',4,'mode',5,'value',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,29,e,s,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
_(h1I,o0I)
var oBJ=_mz(z,'u-popup',['bind:__l',30,'bind:input',1,'borderRadius',2,'class',3,'data-event-opts',4,'mode',5,'value',6,'vueId',7,'vueSlots',8],[],e,s,gg)
_(h1I,oBJ)
var fCJ=_mz(z,'u-popup',['bind:__l',39,'bind:input',1,'borderRadius',2,'class',3,'data-event-opts',4,'height',5,'mode',6,'value',7,'vueId',8,'vueSlots',9,'width',10],[],e,s,gg)
_(h1I,fCJ)
_(r,h1I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_20";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Refund/Refund.wxml'] = [$gwx0_XC_20, './packageStore/Refund/Refund.wxml'];else __wxAppCode__['packageStore/Refund/Refund.wxml'] = $gwx0_XC_20( './packageStore/Refund/Refund.wxml' );
	;__wxRoute = "packageStore/Refund/Refund";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Refund/Refund.js";define("packageStore/Refund/Refund.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Refund/Refund"],{"0825":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={NumberBox:function(){return r.e("components/NumberBox/NumberBox").then(r.bind(null,"99f5"))},uPopup:function(){return r.e("node-modules/uview-ui/components/u-popup/u-popup").then(r.bind(null,"df25"))}},o=function(){var t=this;t.$createElement,t._self._c,t._isMounted||(t.e0=function(e){t.afterTypeShow=1},t.e1=function(e){t.afterTypeShow=2},t.e2=function(e){t.ReturnMoneyQuery.goodsStateShow=0},t.e3=function(e){t.ReturnMoneyQuery.goodsStateShow=1})},i=[]},"08fd":function(t,e,r){var n=r("5111");r.n(n).a},2757:function(t,e,r){r.r(e);var n=r("b7f9"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},"50d2":function(t,e,r){r.r(e);var n=r("0825"),o=r("2757");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("08fd");var u=r("f0c5"),a=Object(u.a)(o.default,n.b,n.c,!1,null,"14db6830",null,!1,n.a,void 0);e.default=a.exports},5111:function(t,e,r){},"955f":function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("50d2"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},b7f9:function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),u=n("60a3"),a=n("b843");function c(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,i,u,a=[],c=!0,s=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(a.push(n.value),a.length!==e);c=!0);}catch(t){s=!0,o=t}finally{try{if(!c&&null!=r.return&&(u=r.return(),Object(u)!==u))return}finally{if(s)throw o}}return a}}(t,e)||function(t,e){if(t){if("string"==typeof t)return s(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?s(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function s(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function f(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */f=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},u="function"==typeof Symbol?Symbol:{},a=u.iterator||"@@iterator",c=u.asyncIterator||"@@asyncIterator",s=u.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function h(t,e,r,n){var o=e&&e.prototype instanceof b?e:b,u=Object.create(o.prototype),a=new I(n||[]);return i(u,"_invoke",{value:j(t,r,a)}),u}function d(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=h;var p="suspendedStart",y="executing",v="completed",m={};function b(){}function g(){}function w(){}var S={};l(S,a,(function(){return this}));var x=Object.getPrototypeOf,k=x&&x(x(P([])));k&&k!==r&&n.call(k,a)&&(S=k);var _=w.prototype=b.prototype=Object.create(S);function R(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function O(t,e){function r(i,u,a,c){var s=d(t[i],t,u);if("throw"!==s.type){var f=s.arg,l=f.value;return l&&"object"==o(l)&&n.call(l,"__await")?e.resolve(l.__await).then((function(t){r("next",t,a,c)}),(function(t){r("throw",t,a,c)})):e.resolve(l).then((function(t){f.value=t,a(f)}),(function(t){return r("throw",t,a,c)}))}c(s.arg)}var u;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return u=u?u.then(o,o):o()}})}function j(e,r,n){var o=p;return function(i,u){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw u;return{value:t,done:!0}}for(n.method=i,n.arg=u;;){var a=n.delegate;if(a){var c=T(a,n);if(c){if(c===m)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===p)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var s=d(e,r,n);if("normal"===s.type){if(o=n.done?v:"suspendedYield",s.arg===m)continue;return{value:s.arg,done:n.done}}"throw"===s.type&&(o=v,n.method="throw",n.arg=s.arg)}}}function T(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,T(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=d(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var u=i.arg;return u?u.done?(r[e.resultName]=u.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):u:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function L(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function E(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function I(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(L,this),this.reset(!0)}function P(e){if(e||""===e){var r=e[a];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,u=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return u.next=u}}throw new TypeError(o(e)+" is not iterable")}return g.prototype=w,i(_,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:g,configurable:!0}),g.displayName=l(w,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,l(t,s,"GeneratorFunction")),t.prototype=Object.create(_),t},e.awrap=function(t){return{__await:t}},R(O.prototype),l(O.prototype,c,(function(){return this})),e.AsyncIterator=O,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var u=new O(h(t,r,n,o),i);return e.isGeneratorFunction(r)?u:u.next().then((function(t){return t.done?t.value:u.next()}))},R(_),l(_,s,"Generator"),l(_,a,(function(){return this})),l(_,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=P,I.prototype={constructor:I,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(E),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return a.type="throw",a.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var u=this.tryEntries[i],a=u.completion;if("root"===u.tryLoc)return o("end");if(u.tryLoc<=this.prev){var c=n.call(u,"catchLoc"),s=n.call(u,"finallyLoc");if(c&&s){if(this.prev<u.catchLoc)return o(u.catchLoc,!0);if(this.prev<u.finallyLoc)return o(u.finallyLoc)}else if(c){if(this.prev<u.catchLoc)return o(u.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<u.finallyLoc)return o(u.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var u=i?i.completion:{};return u.type=t,u.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(u)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),E(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;E(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:P(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function l(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function h(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,d(n.key),n)}}function d(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function p(t,e,r){return e=y(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],y(t).constructor):e.apply(t,r))}function y(t){return(y=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function v(t,e){return(v=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var m=function(t){function r(){var t;return l(this,r),(t=p(this,r,arguments)).cargoStatusShowFalg=!1,t.refundTypeShow=!1,t.reasonShowFalg=!1,t.list=[],t.ReturnMoneyQuery={goodsState:0,goodsStateShow:0,orderCode:"",orderProductIds:"",refundFee:0,returnDesc:"",returnImgs:"",returnReason:0},t.sellPriceitem=0,t.liyouData=[],t.liyoutext="",t.afterRefund="",t.orderId=0,t.isIphone=!1,t.commentImgs="",t.afterType=1,t.isAllSelect=0,t.afterTypeShow=1,t.isRefund=!1,t.nefundNum=1,t.state="",t.checkRefundInfo={},t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&v(t,e)}(r,t),function(t,e,r){e&&h(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"priceitem",get:function(){var t=0;if(0==this.nefundNum)t=0;else for(var e in this.checkRefundInfo.refundPriceMap)Number(e)==this.nefundNum&&(t=Number(this.checkRefundInfo.refundPriceMap[e]));return this.sellPriceitem=t.toFixed(2),t.toFixed(2)}},{key:"onLoad",value:function(t){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function e(){return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.orderId=t.orderId,this.state=t.state,this.isAllSelect=t.isAllSelect,this.getReasonEnums(),this.checkRefundTabInfo(this.orderId);case 5:case"end":return e.stop()}}),e,this)})))}},{key:"checkRefundTabInfo",value:function(t){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function e(){var r,n,o,i;return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.checkRefundTabInfo)({orderId:t});case 2:r=e.sent,n=c(r,2),o=n[0],i=n[1],o||(this.checkRefundInfo=i);case 7:case"end":return e.stop()}}),e,this)})))}},{key:"confirmTap",value:function(){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function t(){return f().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.isRefund){t.next=5;break}return t.next=3,this.ReturnMoney();case 3:t.next=6;break;case 5:e.showToast({title:"商品已在售后，请勿重新操作！",icon:"none"});case 6:case"end":return t.stop()}}),t,this)})))}},{key:"getReasonEnums",value:function(){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function t(){var e,r,n,o;return f().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.getReasonSelect)();case 2:if(e=t.sent,r=c(e,2),n=r[0],o=r[1],!n){t.next=8;break}return t.abrupt("return");case 8:this.liyouData=o,this.liyoutext=this.liyouData[0];case 10:case"end":return t.stop()}}),t,this)})))}},{key:"ReturnMoney",value:function(){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function t(){var r,n,o;return f().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(""!==this.ReturnMoneyQuery.goodsState){t.next=4;break}e.showToast({title:"请选择货物状态！",duration:2e3,icon:"none"}),t.next=27;break;case 4:if(""!=this.liyoutext){t.next=8;break}e.showToast({title:"请选择退款原因！",duration:2e3,icon:"none"}),t.next=27;break;case 8:return e.showLoading({title:"正在提交..."}),r=[],(n={}).number=this.nefundNum,n.skuId=this.checkRefundInfo.skuId,r.push(n),t.next=16,(0,a.submitReason)({orderId:this.orderId,afterType:this.afterType,goodsState:this.ReturnMoneyQuery.goodsState,price:this.sellPriceitem,returnReason:this.liyoutext,explain:this.ReturnMoneyQuery.returnDesc,image:this.commentImgs,skus:r,isAllSelect:this.isAllSelect,fullRefundFlag:this.nefundNum==this.checkRefundInfo.buyNumber?1:2});case 16:if(o=t.sent,!c(o,1)[0]){t.next=23;break}return e.showToast({title:"商品已在售后，请勿重新操作！",duration:2e3,icon:"none"}),e.hideLoading(),t.abrupt("return");case 23:e.hideLoading(),this.isRefund=!0,e.showToast({title:"提交成功"}),setTimeout((function(){e.navigateBack({delta:1})}),2e3);case 27:case"end":return t.stop()}}),t,this)})))}},{key:"returnReasonTap",value:function(t,e){this.ReturnMoneyQuery.returnReason=e,this.liyoutext=t}},{key:"openStatusSelect",value:function(){this.cargoStatusShowFalg=!0}},{key:"refundType",value:function(){this.refundTypeShow=!0}},{key:"openReasonSelect",value:function(){this.reasonShowFalg=!0}},{key:"closeStatusSelect",value:function(){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function t(){return f().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.ReturnMoneyQuery.goodsState=this.ReturnMoneyQuery.goodsStateShow,this.cargoStatusShowFalg=!1;case 2:case"end":return t.stop()}}),t,this)})))}},{key:"closeAfterSelect",value:function(){this.afterType=this.afterTypeShow,this.refundTypeShow=!1}},{key:"closeReasonSelect",value:function(){this.reasonShowFalg=!1}}]),r}(u.Vue);m=(0,i.__decorate)([u.Component],m),r.default=m}).call(this,n("543d").default)}},[["955f","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/Refund/Refund.js'});require("packageStore/Refund/Refund.js");$gwx0_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_21 || [];
function gz$gwx0_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-14398a37'])
Z([[7],[3,'loading']])
Z([1,7])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'290rpx']],[1,'160rpx']],[1,'50rpx']],[1,'60rpx']],[1,'520rpx']]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'100%']],[1,'100%']],[1,'50%']],[1,'100%']],[1,'100%']]])
Z([1,false])
Z([3,'0bee8a6a-1'])
Z([[4],[[5],[1,'default']]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([1,true])
Z(z[0])
Z([3,'__e'])
Z([3,'8'])
Z(z[10])
Z(z[1])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'clickTopSwiper']]]]]]]]])
Z([3,'aspectFill'])
Z([[7],[3,'shopBanner']])
Z([3,'round'])
Z([3,'thumbnail'])
Z([[2,'+'],[[2,'+'],[1,'0bee8a6a-2'],[1,',']],[1,'0bee8a6a-1']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z([3,'title-block data-v-14398a37'])
Z(z[0])
Z(z[12])
Z(z[1])
Z([3,'#999'])
Z([[8],'fontWeight',[1,400]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'linkShop']]]]]]]]])
Z([3,'查看全部商品'])
Z(z[27])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z([3,'22'])
Z([[2,'+'],[[2,'+'],[1,'0bee8a6a-3'],[1,',']],[1,'0bee8a6a-1']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g2']],[1,0]])
Z(z[1])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'shopCol']])
Z(z[39])
Z(z[12])
Z([3,'good-item data-v-14398a37'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'linkResource']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'shopCol']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z(z[0])
Z(z[1])
Z([[7],[3,'item']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'0bee8a6a-4-'],[[7],[3,'inx']]],[1,',']],[1,'0bee8a6a-1']])
Z(z[0])
Z(z[1])
Z([3,'#ccc'])
Z(z[33])
Z([3,'nomore'])
Z([[2,'+'],[[2,'+'],[1,'0bee8a6a-5'],[1,',']],[1,'0bee8a6a-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_21=true;
var x=['./packageStore/SecondPage/Shop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_21_1()
var hEJ=_mz(z,'juss-skeleton',['bind:__l',0,'class',1,'loading',1,'rows',2,'rowsHeight',3,'rowsWidth',4,'title',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,9,e,s,gg)){oFJ.wxVkey=1
var oHJ=_mz(z,'u-swiper',['autoplay',10,'bind:__l',1,'bind:click',2,'borderRadius',3,'circular',4,'class',5,'data-event-opts',6,'imgMode',7,'list',8,'mode',9,'name',10,'vueId',11],[],e,s,gg)
_(oFJ,oHJ)
}
var cGJ=_v()
_(hEJ,cGJ)
if(_oz(z,22,e,s,gg)){cGJ.wxVkey=1
var lIJ=_n('view')
_rz(z,lIJ,'class',23,e,s,gg)
var tKJ=_mz(z,'u-icon',['bind:__l',24,'bind:click',1,'class',2,'color',3,'customStyle',4,'data-event-opts',5,'label',6,'labelColor',7,'labelPos',8,'labelSize',9,'name',10,'size',11,'vueId',12],[],e,s,gg)
_(lIJ,tKJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,37,e,s,gg)){aJJ.wxVkey=1
var eLJ=_n('view')
_rz(z,eLJ,'class',38,e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
var oNJ=function(oPJ,xOJ,fQJ,gg){
var hSJ=_mz(z,'view',['bindtap',43,'class',1,'data-event-opts',2],[],oPJ,xOJ,gg)
var oTJ=_mz(z,'good-item',['bind:__l',46,'class',1,'item',2,'vueId',3],[],oPJ,xOJ,gg)
_(hSJ,oTJ)
_(fQJ,hSJ)
return fQJ
}
bMJ.wxXCkey=4
_2z(z,41,oNJ,e,s,gg,bMJ,'item','inx','inx')
var cUJ=_mz(z,'u-loadmore',['bind:__l',50,'class',1,'color',2,'fontSize',3,'status',4,'vueId',5],[],e,s,gg)
_(eLJ,cUJ)
_(aJJ,eLJ)
}
aJJ.wxXCkey=1
aJJ.wxXCkey=3
_(cGJ,lIJ)
}
oFJ.wxXCkey=1
oFJ.wxXCkey=3
cGJ.wxXCkey=1
cGJ.wxXCkey=3
_(r,hEJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_21";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/SecondPage/Shop.wxml'] = [$gwx0_XC_21, './packageStore/SecondPage/Shop.wxml'];else __wxAppCode__['packageStore/SecondPage/Shop.wxml'] = $gwx0_XC_21( './packageStore/SecondPage/Shop.wxml' );
	;__wxRoute = "packageStore/SecondPage/Shop";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/SecondPage/Shop.js";define("packageStore/SecondPage/Shop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/SecondPage/Shop"],{1465:function(t,e,r){r.r(e);var n=r("25ef"),o=r("fb36");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("4627");var a=r("f0c5"),u=Object(a.a)(o.default,n.b,n.c,!1,null,"14398a37",null,!1,n.a,void 0);e.default=u.exports},"25ef":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return i})),r.d(e,"a",(function(){return n}));var n={JussSkeleton:function(){return r.e("components/JussSkeleton/JussSkeleton").then(r.bind(null,"aa95"))},uSwiper:function(){return r.e("node-modules/uview-ui/components/u-swiper/u-swiper").then(r.bind(null,"1153"))},uIcon:function(){return r.e("node-modules/uview-ui/components/u-icon/u-icon").then(r.bind(null,"f86b"))},uLoadmore:function(){return r.e("node-modules/uview-ui/components/u-loadmore/u-loadmore").then(r.bind(null,"eb64"))}},o=function(){var t=this,e=(t.$createElement,t._self._c,t.shopBanner.length),r=t.shopCol.length,n=r>0?t.shopCol.length:null;t.$mp.data=Object.assign({},{$root:{g0:e,g1:r,g2:n}})},i=[]},4627:function(t,e,r){var n=r("a87a");r.n(n).a},"4a4a":function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("1465"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},a87a:function(t,e,r){},db5e:function(e,r,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),u=n("60a3"),c=n("0b42"),l=n("a5be"),f=n("6022");function s(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,i,a,u=[],c=!0,l=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(t){l=!0,o=t}finally{try{if(!c&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(l)throw o}}return u}}(t,e)||function(t,e){if(t){if("string"==typeof t)return h(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?h(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function h(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function p(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */p=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function f(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{f({},"")}catch(t){f=function(t,e,r){return t[e]=r}}function s(t,e,r,n){var o=e&&e.prototype instanceof b?e:b,a=Object.create(o.prototype),u=new I(n||[]);return i(a,"_invoke",{value:L(t,r,u)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=s;var d="suspendedStart",y="executing",v="completed",m={};function b(){}function g(){}function w(){}var _={};f(_,u,(function(){return this}));var k=Object.getPrototypeOf,S=k&&k(k(C([])));S&&S!==r&&n.call(S,u)&&(_=S);var j=w.prototype=b.prototype=Object.create(_);function O(t){["next","throw","return"].forEach((function(e){f(t,e,(function(t){return this._invoke(e,t)}))}))}function E(t,e){function r(i,a,u,c){var l=h(t[i],t,a);if("throw"!==l.type){var f=l.arg,s=f.value;return s&&"object"==o(s)&&n.call(s,"__await")?e.resolve(s.__await).then((function(t){r("next",t,u,c)}),(function(t){r("throw",t,u,c)})):e.resolve(s).then((function(t){f.value=t,u(f)}),(function(t){return r("throw",t,u,c)}))}c(l.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function L(e,r,n){var o=d;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var u=n.delegate;if(u){var c=x(u,n);if(c){if(c===m)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===d)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var l=h(e,r,n);if("normal"===l.type){if(o=n.done?v:"suspendedYield",l.arg===m)continue;return{value:l.arg,done:n.done}}"throw"===l.type&&(o=v,n.method="throw",n.arg=l.arg)}}}function x(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,x(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=h(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function P(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function T(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function I(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(P,this),this.reset(!0)}function C(e){if(e||""===e){var r=e[u];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return g.prototype=w,i(j,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:g,configurable:!0}),g.displayName=f(w,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,f(t,l,"GeneratorFunction")),t.prototype=Object.create(j),t},e.awrap=function(t){return{__await:t}},O(E.prototype),f(E.prototype,c,(function(){return this})),e.AsyncIterator=E,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new E(s(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},O(j),f(j,l,"Generator"),f(j,u,(function(){return this})),f(j,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=C,I.prototype={constructor:I,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(T),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return u.type="throw",u.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],u=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),l=n.call(a,"finallyLoc");if(c&&l){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!l)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),T(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;T(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:C(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function d(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function y(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,v(n.key),n)}}function v(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function m(t,e,r){return e=b(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],b(t).constructor):e.apply(t,r))}function b(t){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function g(t,e){return(g=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var w=function(t){function e(){var t;return d(this,e),(t=m(this,e,arguments)).loading=!0,t.shopBanner=[],t.shopIcons=[],t.shopCol=[],t.LISTITEM_BG=c.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&g(t,e)}(e,t),function(t,e,r){e&&y(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"onLoad",value:function(){return(0,i.__awaiter)(this,void 0,void 0,p().mark((function t(){return p().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.queryShopResource({pageCode:"home_page",boothCode:["shop_home_banner","shop_home_icon","shop_home_recommend"]});case 2:this.loading=!1;case 3:case"end":return t.stop()}}),t,this)})))}},{key:"queryShopResource",value:function(t){return(0,i.__awaiter)(this,void 0,void 0,p().mark((function e(){var r,n,o,i,a,u,c,l,h;return p().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.pageCode,n=t.boothCode,e.next=3,(0,f.queryListBoothResource)({pageCode:r,boothCode:n});case 3:o=e.sent,i=s(o,2),a=i[0],u=i[1],a||(c=u.find((function(t){return"shop_home_banner"===t.boothCode})),l=u.find((function(t){return"shop_home_icon"===t.boothCode})),h=u.find((function(t){return"shop_home_recommend"===t.boothCode})),this.shopBanner=c&&c.boothResources||[],this.shopIcons=l&&l.boothResources||[],this.shopCol=h&&h.boothResources||[]);case 8:case"end":return e.stop()}}),e,this)})))}},{key:"clickTopSwiper",value:function(t){var e=this.shopBanner[t];this.biz.trackEvent("Shop_Home_Banner",{name:e.name}),this.$skip(e.jumpContent,e.jumpType,{authorize:e.authorize})}},{key:"linkMenu",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}},{key:"linkResource",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}},{key:"linkShop",value:function(){this.$skip("/packageStore/List/List","inside_mini")}}]),e}(a.default);(0,i.__decorate)([(0,l.TrackEvent)("Shop_Home_V")],w.prototype,"onLoad",null),(0,i.__decorate)([(0,l.TrackEvent)("Shop_Home_Icon")],w.prototype,"linkMenu",null),(0,i.__decorate)([(0,l.TrackEvent)("Shop_Home_Item")],w.prototype,"linkResource",null),(0,i.__decorate)([(0,l.TrackEvent)("Shop_Home_More")],w.prototype,"linkShop",null),w=(0,i.__decorate)([(0,u.Component)({components:{GoodItem:function(){n.e("packageStore/SecondPage/components/GoodItem/GoodItem").then(function(){return resolve(n("ceca"))}.bind(null,n)).catch(n.oe)}}})],w),r.default=w},fb36:function(t,e,r){r.r(e);var n=r("db5e"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a}},[["4a4a","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/SecondPage/Shop.js'});require("packageStore/SecondPage/Shop.js");$gwx0_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_22 || [];
function gz$gwx0_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_22=true;
var x=['./packageStore/SecondPage/components/GoodItem/GoodItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_22";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/SecondPage/components/GoodItem/GoodItem.wxml'] = [$gwx0_XC_22, './packageStore/SecondPage/components/GoodItem/GoodItem.wxml'];else __wxAppCode__['packageStore/SecondPage/components/GoodItem/GoodItem.wxml'] = $gwx0_XC_22( './packageStore/SecondPage/components/GoodItem/GoodItem.wxml' );
	;__wxRoute = "packageStore/SecondPage/components/GoodItem/GoodItem";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/SecondPage/components/GoodItem/GoodItem.js";define("packageStore/SecondPage/components/GoodItem/GoodItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof");require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/SecondPage/components/GoodItem/GoodItem"],{"015a":function(t,o,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=n("9ab4"),u=function(e){return e&&e.__esModule?e:{default:e}}(n("66fd")),a=n("60a3");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function i(e,t,o){return t=p(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],p(e).constructor):t.apply(e,o))}function p(e){return(p=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function l(e,t){return(l=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var d=function(e){function t(){return f(this,t),i(this,t,arguments)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&l(e,t)}(t,e),function(e,t,o){return Object.defineProperty(e,"prototype",{writable:!1}),e}(t)}(u.default);(0,c.__decorate)([(0,a.Prop)({required:!0,default:{}})],d.prototype,"item",void 0),d=(0,c.__decorate)([a.Component],d),o.default=d},7104:function(e,t,o){var n=o("8d8e");o.n(n).a},"8d8e":function(e,t,o){},ca8f:function(e,t,o){o.r(t);var n=o("015a"),r=o.n(n);for(var c in n)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(c);t.default=r.a},ceca:function(e,t,o){o.r(t);var n=o("db0e"),r=o("ca8f");for(var c in r)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(c);o("7104");var u=o("f0c5"),a=Object(u.a)(r.default,n.b,n.c,!1,null,"89288ab2",null,!1,n.a,void 0);t.default=a.exports},db0e:function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return r})),o.d(t,"a",(function(){}));var n=function(){this.$createElement,this._self._c},r=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageStore/SecondPage/components/GoodItem/GoodItem-create-component",{"packageStore/SecondPage/components/GoodItem/GoodItem-create-component":function(e,t,o){o("543d").createComponent(o("ceca"))}},[["packageStore/SecondPage/components/GoodItem/GoodItem-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageStore/SecondPage/components/GoodItem/GoodItem.js'});require("packageStore/SecondPage/components/GoodItem/GoodItem.js");$gwx0_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_23 || [];
function gz$gwx0_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'verify data-v-740c49fe'])
Z([3,'verify-item data-v-740c49fe'])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'skus']],[[6],[[6],[[7],[3,'orderDetail']],[3,'skus']],[1,0]]])
Z([[6],[[7],[3,'orderDetail']],[3,'writeOffCouponList']])
Z([[7],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_23=true;
var x=['./packageStore/Verify/Verify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_23_1()
var aXJ=_n('view')
_rz(z,aXJ,'class',0,e,s,gg)
var eZJ=_n('view')
_rz(z,eZJ,'class',1,e,s,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,2,e,s,gg)){b1J.wxVkey=1
}
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,3,e,s,gg)){o2J.wxVkey=1
}
b1J.wxXCkey=1
o2J.wxXCkey=1
_(aXJ,eZJ)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,4,e,s,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
_(r,aXJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_23";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageStore/Verify/Verify.wxml'] = [$gwx0_XC_23, './packageStore/Verify/Verify.wxml'];else __wxAppCode__['packageStore/Verify/Verify.wxml'] = $gwx0_XC_23( './packageStore/Verify/Verify.wxml' );
	;__wxRoute = "packageStore/Verify/Verify";__wxRouteBegin = true;__wxAppCurrentFile__="packageStore/Verify/Verify.js";define("packageStore/Verify/Verify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["packageStore/Verify/Verify"],{6169:function(t,e,r){},"8b6f":function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=n("a5be"),u=n("b843"),c=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),f=n("60a3"),l=n("4bb5"),s=n("0b42");function h(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,i,a,u=[],c=!0,f=!1;try{if(i=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;c=!1}else for(;!(c=(n=i.call(r)).done)&&(u.push(n.value),u.length!==e);c=!0);}catch(t){f=!0,o=t}finally{try{if(!c&&null!=r.return&&(a=r.return(),Object(a)!==a))return}finally{if(f)throw o}}return u}}(t,e)||function(t,e){if(t){if("string"==typeof t)return p(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?p(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function d(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */d=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},u=a.iterator||"@@iterator",c=a.asyncIterator||"@@asyncIterator",f=a.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function s(t,e,r,n){var o=e&&e.prototype instanceof m?e:m,a=Object.create(o.prototype),u=new D(n||[]);return i(a,"_invoke",{value:k(t,r,u)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=s;var p="suspendedStart",y="executing",v="completed",b={};function m(){}function g(){}function w(){}var _={};l(_,u,(function(){return this}));var O=Object.getPrototypeOf,x=O&&O(O(T([])));x&&x!==r&&n.call(x,u)&&(_=x);var L=w.prototype=m.prototype=Object.create(_);function j(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function E(t,e){function r(i,a,u,c){var f=h(t[i],t,a);if("throw"!==f.type){var l=f.arg,s=l.value;return s&&"object"==o(s)&&n.call(s,"__await")?e.resolve(s.__await).then((function(t){r("next",t,u,c)}),(function(t){r("throw",t,u,c)})):e.resolve(s).then((function(t){l.value=t,u(l)}),(function(t){return r("throw",t,u,c)}))}c(f.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function k(e,r,n){var o=p;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var u=n.delegate;if(u){var c=P(u,n);if(c){if(c===b)continue;return c}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===p)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var f=h(e,r,n);if("normal"===f.type){if(o=n.done?v:"suspendedYield",f.arg===b)continue;return{value:f.arg,done:n.done}}"throw"===f.type&&(o=v,n.method="throw",n.arg=f.arg)}}}function P(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,P(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),b;var i=h(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,b;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,b):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,b)}function S(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function I(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function D(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(S,this),this.reset(!0)}function T(e){if(e||""===e){var r=e[u];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return g.prototype=w,i(L,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:g,configurable:!0}),g.displayName=l(w,f,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,l(t,f,"GeneratorFunction")),t.prototype=Object.create(L),t},e.awrap=function(t){return{__await:t}},j(E.prototype),l(E.prototype,c,(function(){return this})),e.AsyncIterator=E,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new E(s(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},j(L),l(L,f,"Generator"),l(L,u,(function(){return this})),l(L,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=T,D.prototype={constructor:D,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(I),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return u.type="throw",u.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],u=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),f=n.call(a,"finallyLoc");if(c&&f){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!f)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,b):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),b},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),I(r),b}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;I(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:T(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),b}},e}function y(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function v(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,b(n.key),n)}}function b(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function m(t,e,r){return e=g(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],g(t).constructor):e.apply(t,r))}function g(t){return(g=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function w(t,e){return(w=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var _,O=(0,l.namespace)("auth");!function(t){t[t["未使用"]=1]="未使用",t[t["已使用"]=2]="已使用",t[t["已过期"]=3]="已过期",t[t["已失效"]=4]="已失效"}(_||(_={}));var x=function(t){function r(){var t;return y(this,r),(t=m(this,r,arguments)).REDCOUPON=s.REDCOUPON,t.codeStatus=_,t.showBtn=!1,t.orderDetail={},t.code="",t.orderId="",t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&w(t,e)}(r,t),function(t,e,r){e&&v(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"onLoad",value:function(t){var e=this;this.code=t.code,this.orderId=t.orderId,(0,a.asyncCheck)((function(){var t;return(null===(t=e.userInfo)||void 0===t?void 0:t.shopToken)||null})).then((function(){return(0,i.__awaiter)(e,void 0,void 0,d().mark((function t(){return d().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.getDataList(this.orderId);case 2:1===this.orderDetail.writeOffCouponList[0].state&&(this.showBtn=!0);case 3:case"end":return t.stop()}}),t,this)})))}))}},{key:"getDataList",value:function(t){return(0,i.__awaiter)(this,void 0,void 0,d().mark((function e(){var r,n,o,i;return d().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,u.GetOrderDetail)({orderId:t,noticeId:0});case 2:r=e.sent,n=h(r,2),o=n[0],i=n[1],o||(this.orderDetail=i);case 7:case"end":return e.stop()}}),e,this)})))}},{key:"verify",value:function(){return(0,i.__awaiter)(this,void 0,void 0,d().mark((function t(){var r,n,o;return d().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,u.codeVerify)({scanResult:this.orderDetail.writeOffCouponList?this.orderDetail.writeOffCouponList[0].couponCodeJson:"",version:1});case 2:if(r=t.sent,n=h(r,1),o=n[0]){t.next=13;break}return e.showToast({title:"核销成功",icon:"none"}),this.showBtn=!1,t.next=10,this.getDataList(this.orderId);case 10:this.$forceUpdate(),t.next=14;break;case 13:e.showToast({title:o.rtnMessage,icon:"none"});case 14:case"end":return t.stop()}}),t,this)})))}}]),r}(c.default);(0,i.__decorate)([O.State("userInfo")],x.prototype,"userInfo",void 0),x=(0,i.__decorate)([f.Component],x),r.default=x}).call(this,n("543d").default)},"997b":function(t,e,r){r.r(e);var n=r("daee"),o=r("bffd");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("a211");var a=r("f0c5"),u=Object(a.a)(o.default,n.b,n.c,!1,null,"740c49fe",null,!1,n.a,void 0);e.default=u.exports},"9afb":function(t,e,r){(function(t,e){r("6cdc");var n=function(t){return t&&t.__esModule?t:{default:t}}(r("997b"));t.__webpack_require_UNI_MP_PLUGIN__=r,e(n.default)}).call(this,r("bc2e").default,r("543d").createPage)},a211:function(t,e,r){var n=r("6169");r.n(n).a},bffd:function(t,e,r){r.r(e);var n=r("8b6f"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a},daee:function(t,e,r){r.d(e,"b",(function(){return n})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.orderDetail.skus&&t.orderDetail.skus[0]?t.orderDetail.skus[0].value.split(","):null),r=t.orderDetail.writeOffCouponList?t.orderDetail.writeOffCouponList[0].periodEndTime.slice(0,10):null;t.$mp.data=Object.assign({},{$root:{g0:e,g1:r}})},o=[]}},[["9afb","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageStore/Verify/Verify.js'});require("packageStore/Verify/Verify.js");