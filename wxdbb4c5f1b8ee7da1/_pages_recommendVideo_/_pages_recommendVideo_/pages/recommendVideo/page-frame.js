var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/recommendVideo/index.json'] = {"navigationBarTitleText":"推荐视频","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/recommendVideo/index.wxml"]=["./footer.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40 || [];
__WXML_GLOBAL__.ops_set.$gwx40=z;
__WXML_GLOBAL__.ops_init.$gwx40=true;
var nv_require=function(){var nnm={"m_./pages/recommendVideo/index.wxml:tools":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/recommendVideo/index.wxml']={};
f_['./pages/recommendVideo/index.wxml']['tools'] =nv_require("m_./pages/recommendVideo/index.wxml:tools");
function np_0(){var nv_module={nv_exports:{}};var nv_moviePointMap = ({'nv_3':'buy','nv_4':'book',});nv_module.nv_exports = ({nv_moviePointMap:nv_moviePointMap,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx40();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/recommendVideo/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/recommendVideo/');$gwx40_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_0 || [];
function gz$gwx40_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'recommend-video'])
Z([3,'viewReport'])
Z([3,'listScrollBottom'])
Z([3,'video-list_scroll'])
Z([[7],[3,'scrollTop']])
Z([a,[3,'height: '],[[7],[3,'scrollH']],[3,'rpx']])
Z([a,[3,'min-height: '],[[2,'+'],[[7],[3,'scrollH']],[1,164]],z[5][3]])
Z([3,'onTapNavi'])
Z([3,'video-score scroll-view-stats'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[7],[3,'movieId']]])
Z([3,'b_movie_jqveggu9_mc'])
Z([a,[3,'{movie_id:\x27'],z[9][2],[3,'\x27}']])
Z([3,'b_movie_jqveggu9_mv'])
Z([3,'video-msg'])
Z([3,'video-msg_img'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'video-msg_sub'])
Z([3,'video-msg_title'])
Z([a,[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[6],[[7],[3,'movie']],[3,'score']])
Z([3,'video-msg_subtitle'])
Z([3,'猫眼评分'])
Z([3,'video-msg_score'])
Z([a,[[6],[[7],[3,'movie']],[3,'score']]])
Z([[2,'&&'],[[6],[[7],[3,'movie']],[3,'wish']],[[2,'!'],[[6],[[7],[3,'movie']],[3,'score']]]])
Z(z[20])
Z([3,'video-msg_want'])
Z([a,[[6],[[7],[3,'movie']],[3,'wish']]])
Z([3,'人想看'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'movie']],[3,'viewedSt']],[[7],[3,'isLogin']]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,2]]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]]])
Z([3,'video-my'])
Z([3,'video-my_img'])
Z([[7],[3,'avatar']])
Z([[6],[[7],[3,'movie']],[3,'myScore']])
Z([3,'video-my_scored'])
Z([3,'video-my-text'])
Z([3,'我评'])
Z([3,'video-my-score'])
Z([a,[[6],[[7],[3,'movie']],[3,'myScore']],[3,'分']])
Z([[2,'!'],[[6],[[7],[3,'movie']],[3,'myScore']]])
Z([3,'goToScore'])
Z([3,'video-my_seen scroll-view-stats'])
Z([3,'b_movie_u48abnmb_mv'])
Z([a,z[11][1],z[9][2],z[11][3]])
Z(z[35])
Z([3,'已看过'])
Z([3,'video-my-arrow'])
Z(z[37])
Z([3,'去评分'])
Z([3,'video-drop'])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,1]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,2]]]],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,1]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,2]]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,1]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,3]]]]])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapLike'],[1,'goToLogin']])
Z([a,[3,'video-drop-text scroll-view-stats '],[[2,'?:'],[[6],[[7],[3,'movie']],[3,'wishst']],[1,'video-drop-wanted'],[1,'']]])
Z([3,'b_movie_o9ndlhqw_mv'])
Z([a,z[11][1],z[9][2],[3,'\x27, sort:\x27mzk\x27, type:\x27xk\x27, trailer_id:\x27\x27}']])
Z([a,[[2,'?:'],[[6],[[7],[3,'movie']],[3,'wishst']],[1,'已想看'],[1,'想看']]])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,2]]],[[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,1]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,2]]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,3]]]])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapNavi'],[1,'goToLogin']])
Z([3,'video-drop-text video-drop-seen scroll-view-stats'])
Z([a,[3,'/pages/reviewsub/review?movieId\x3d'],z[9][2],[3,'\x26required\x3dscore']])
Z([3,'b_movie_xhalltje_mc'])
Z([a,z[11][1],z[9][2],z[11][3]])
Z([3,'b_movie_xhalltje_mv'])
Z([3,'看过'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,3]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,4]]]])
Z(z[7])
Z([3,'video-drop-text video-drop-buy scroll-view-stats'])
Z([a,[3,'/pages/cinemasub/movie?movieId\x3d'],z[9][2]])
Z([3,'b_movie_zm5oeodz_mc'])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'custom',[[8],'click_type',[[2,'?:'],[[6],[[6],[[7],[3,'movie']],[3,'showStateButton']],[3,'onlyPreShow']],[1,'point'],[[6],[[6],[[7],[3,'tools']],[3,'moviePointMap']],[[2,'+'],[[6],[[7],[3,'movie']],[3,'showSt']],[1,'']]]]]]])
Z([3,'b_movie_zm5oeodz_mv'])
Z([a,z[11][1],z[9][2],z[11][3]])
Z([a,[3,'background: '],[[6],[[6],[[7],[3,'movie']],[3,'showStateButton']],[3,'color']],[3,' !important; box-shadow: 0 4rpx 4rpx 0 '],[[6],[[6],[[7],[3,'movie']],[3,'showStateButton']],[3,'color']],[3,'33']])
Z([a,[[6],[[6],[[7],[3,'movie']],[3,'showStateButton']],[3,'content']]])
Z([3,'tab-sticky'])
Z([3,'tabScroll'])
Z([3,'video-tab'])
Z([[7],[3,'scrollLeft']])
Z([3,'video-tab_list'])
Z([[7],[3,'videoTagList']])
Z([3,'moduleId'])
Z([3,'tabTap'])
Z([a,[3,'video-tab-text scroll-view-stats '],[[2,'?:'],[[2,'==='],[[7],[3,'tabActive']],[[6],[[7],[3,'item']],[3,'moduleId']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'moduleId']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'moduleName']])
Z([3,'b_movie_y0qlie4x_mc'])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'module_name',[[6],[[7],[3,'tabLab']],[3,'tabName']]]]])
Z([3,'b_movie_y0qlie4x_mv'])
Z([a,[[6],[[7],[3,'item']],[3,'moduleName']]])
Z([[7],[3,'animation']])
Z([3,'video-tab_line'])
Z([3,'video-list'])
Z([[7],[3,'videoList']])
Z([3,'id'])
Z(z[7])
Z([3,'video-item scroll-view-stats'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'b_movie_tzzxy325_mc'])
Z([[9],[[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'index',[[6],[[7],[3,'tabLab']],[3,'tabIndex']]]],[[8],'custom',[[8],'module_name',[[6],[[7],[3,'tabLab']],[3,'tabName']]]]])
Z([3,'b_movie_tzzxy325_mv'])
Z([3,'video-item_bg'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isVertical']],[1,'aspectFit'],[1,'aspectFill']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isVertical']],[[6],[[7],[3,'item']],[3,'verticalPoster']],[[6],[[7],[3,'item']],[3,'poster']]])
Z([3,'video-mask'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'poster']])
Z([3,'video-shade'])
Z([3,'video-item_play'])
Z(z[105])
Z([3,'https://p1.meituan.net/scarlett/666ada81ce926ad0a5704d7fb570c1342988.png'])
Z([[6],[[6],[[7],[3,'item']],[3,'video']],[3,'typeDesc']])
Z([3,'video-item_tag'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'video']],[3,'typeDesc']]])
Z([3,'video-item_time'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'video']],[3,'time']]])
Z(z[13])
Z(z[17])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[6],[[7],[3,'item']],[3,'user']])
Z([3,'video-user'])
Z([3,'user-avatar'])
Z([[6],[[7],[3,'item']],[3,'userAvatar']])
Z([3,'user-nick'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'user']],[3,'nickName']]])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([3,'load-more'])
Z([3,'上拉加载更多～'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'videoList']],[3,'length']],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,3]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,4]]]])
Z([3,'more-video'])
Z([3,'more-video_text'])
Z([3,'没有更多视频啦，快去影院看正片吧'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,3]]])
Z(z[7])
Z([3,'more-video_btn scroll-view-stats'])
Z([a,z[67][1],z[9][2]])
Z([3,'b_movie_gjwarqcf_mc'])
Z([a,z[11][1],z[9][2],z[11][3]])
Z([3,'b_movie_gjwarqcf_mv'])
Z([3,'特惠购票'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'movie']],[3,'movieType']],[1,0]],[[2,'==='],[[6],[[7],[3,'movie']],[3,'showSt']],[1,4]]])
Z(z[7])
Z([3,'more-video_btn more-video_btn_pre scroll-view-stats'])
Z([a,z[67][1],z[9][2]])
Z(z[136])
Z([a,z[11][1],z[9][2],z[11][3]])
Z(z[138])
Z([3,'预售购票'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'videoList']],[3,'length']],[1,0]],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]])
Z([3,'doNothing'])
Z([3,'no-video error-page middle-center-page'])
Z([3,'profile-empty'])
Z([3,'https://s0.pipi.cn/wxapp/images/profile-empty.png'])
Z([3,'title'])
Z(z[131])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_0=true;
var x=['./pages/recommendVideo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_0_1()
var oB=e_[x[0]].j
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',1,'bindscrolltolower',1,'class',2,'scrollTop',3,'style',4],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'style',6,e,s,gg)
var cI=_mz(z,'view',['catchtap',7,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',13,e,s,gg)
var aL=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',16,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',17,e,s,gg)
var xQ=_oz(z,18,e,s,gg)
_(oP,xQ)
_(tM,oP)
var eN=_v()
_(tM,eN)
if(_oz(z,19,e,s,gg)){eN.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',20,e,s,gg)
var fS=_oz(z,21,e,s,gg)
_(oR,fS)
var cT=_n('text')
_rz(z,cT,'class',22,e,s,gg)
var hU=_oz(z,23,e,s,gg)
_(cT,hU)
_(oR,cT)
_(eN,oR)
}
var bO=_v()
_(tM,bO)
if(_oz(z,24,e,s,gg)){bO.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',25,e,s,gg)
var cW=_n('text')
_rz(z,cW,'class',26,e,s,gg)
var oX=_oz(z,27,e,s,gg)
_(cW,oX)
_(oV,cW)
var lY=_oz(z,28,e,s,gg)
_(oV,lY)
_(bO,oV)
}
eN.wxXCkey=1
bO.wxXCkey=1
_(lK,tM)
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,29,e,s,gg)){oJ.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',30,e,s,gg)
var b3=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(aZ,b3)
var t1=_v()
_(aZ,t1)
if(_oz(z,33,e,s,gg)){t1.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',34,e,s,gg)
var x5=_n('text')
_rz(z,x5,'class',35,e,s,gg)
var o6=_oz(z,36,e,s,gg)
_(x5,o6)
_(o4,x5)
var f7=_n('text')
_rz(z,f7,'class',37,e,s,gg)
var c8=_oz(z,38,e,s,gg)
_(f7,c8)
_(o4,f7)
_(t1,o4)
}
var e2=_v()
_(aZ,e2)
if(_oz(z,39,e,s,gg)){e2.wxVkey=1
var h9=_mz(z,'view',['catchtap',40,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var o0=_n('text')
_rz(z,o0,'class',44,e,s,gg)
var cAB=_oz(z,45,e,s,gg)
_(o0,cAB)
_(h9,o0)
var oBB=_n('text')
_rz(z,oBB,'class',46,e,s,gg)
_(h9,oBB)
var lCB=_n('text')
_rz(z,lCB,'class',47,e,s,gg)
var aDB=_oz(z,48,e,s,gg)
_(lCB,aDB)
_(h9,lCB)
_(e2,h9)
}
t1.wxXCkey=1
e2.wxXCkey=1
_(oJ,aZ)
}
else{oJ.wxVkey=2
var tEB=_n('view')
_rz(z,tEB,'class',49,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,50,e,s,gg)){eFB.wxVkey=1
var xIB=_mz(z,'text',['catchtap',51,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var oJB=_oz(z,55,e,s,gg)
_(xIB,oJB)
_(eFB,xIB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,56,e,s,gg)){bGB.wxVkey=1
var fKB=_mz(z,'text',['catchtap',57,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var cLB=_oz(z,63,e,s,gg)
_(fKB,cLB)
_(bGB,fKB)
}
var oHB=_v()
_(tEB,oHB)
if(_oz(z,64,e,s,gg)){oHB.wxVkey=1
var hMB=_mz(z,'text',['catchtap',65,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'data-view_lab',6,'style',7],[],e,s,gg)
var oNB=_oz(z,73,e,s,gg)
_(hMB,oNB)
_(oHB,hMB)
}
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
_(oJ,tEB)
}
oJ.wxXCkey=1
_(fE,cI)
var cOB=_n('view')
_rz(z,cOB,'class',74,e,s,gg)
var oPB=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'bindscroll',75,'class',1,'scrollLeft',2],[],e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',78,e,s,gg)
var aRB=_v()
_(lQB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_mz(z,'text',['data-view_list',-1,'bindtap',81,'class',1,'data-id',2,'data-index',3,'data-name',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7],[],bUB,eTB,gg)
var fYB=_oz(z,89,bUB,eTB,gg)
_(oXB,fYB)
_(oVB,oXB)
return oVB
}
aRB.wxXCkey=2
_2z(z,79,tSB,e,s,gg,aRB,'item','index','moduleId')
var cZB=_mz(z,'view',['animation',90,'class',1],[],e,s,gg)
_(lQB,cZB)
_(oPB,lQB)
_(cOB,oPB)
_(fE,cOB)
var h1B=_n('view')
_rz(z,h1B,'class',92,e,s,gg)
var o2B=_v()
_(h1B,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_mz(z,'navigator',['data-view_list',-1,'catchtap',95,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],l5B,o4B,gg)
var b9B=_mz(z,'image',['class',101,'mode',1,'src',2],[],l5B,o4B,gg)
var xAC=_mz(z,'image',['class',104,'mode',1,'src',2],[],l5B,o4B,gg)
_(b9B,xAC)
var oBC=_n('view')
_rz(z,oBC,'class',107,l5B,o4B,gg)
_(b9B,oBC)
var fCC=_mz(z,'image',['class',108,'mode',1,'src',2],[],l5B,o4B,gg)
_(b9B,fCC)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,111,l5B,o4B,gg)){o0B.wxVkey=1
var cDC=_n('text')
_rz(z,cDC,'class',112,l5B,o4B,gg)
var hEC=_oz(z,113,l5B,o4B,gg)
_(cDC,hEC)
_(o0B,cDC)
}
var oFC=_n('text')
_rz(z,oFC,'class',114,l5B,o4B,gg)
var cGC=_oz(z,115,l5B,o4B,gg)
_(oFC,cGC)
_(b9B,oFC)
o0B.wxXCkey=1
_(e8B,b9B)
var oHC=_n('view')
_rz(z,oHC,'class',116,l5B,o4B,gg)
var aJC=_n('view')
_rz(z,aJC,'class',117,l5B,o4B,gg)
var tKC=_oz(z,118,l5B,o4B,gg)
_(aJC,tKC)
_(oHC,aJC)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,119,l5B,o4B,gg)){lIC.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',120,l5B,o4B,gg)
var bMC=_mz(z,'image',['class',121,'src',1],[],l5B,o4B,gg)
_(eLC,bMC)
var oNC=_n('text')
_rz(z,oNC,'class',123,l5B,o4B,gg)
var xOC=_oz(z,124,l5B,o4B,gg)
_(oNC,xOC)
_(eLC,oNC)
_(lIC,eLC)
}
lIC.wxXCkey=1
_(e8B,oHC)
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,93,c3B,e,s,gg,o2B,'item','index','id')
_(fE,h1B)
var cF=_v()
_(fE,cF)
if(_oz(z,125,e,s,gg)){cF.wxVkey=1
var oPC=_n('view')
_rz(z,oPC,'class',126,e,s,gg)
var fQC=_oz(z,127,e,s,gg)
_(oPC,fQC)
_(cF,oPC)
}
var hG=_v()
_(fE,hG)
if(_oz(z,128,e,s,gg)){hG.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',129,e,s,gg)
var cUC=_n('view')
_rz(z,cUC,'class',130,e,s,gg)
var oVC=_oz(z,131,e,s,gg)
_(cUC,oVC)
_(cRC,cUC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,132,e,s,gg)){hSC.wxVkey=1
var lWC=_mz(z,'view',['catchtap',133,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var aXC=_oz(z,139,e,s,gg)
_(lWC,aXC)
_(hSC,lWC)
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,140,e,s,gg)){oTC.wxVkey=1
var tYC=_mz(z,'view',['catchtap',141,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var eZC=_oz(z,147,e,s,gg)
_(tYC,eZC)
_(oTC,tYC)
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(hG,cRC)
}
var oH=_v()
_(fE,oH)
if(_oz(z,148,e,s,gg)){oH.wxVkey=1
var b1C=_mz(z,'view',['catchtouchmove',149,'class',1],[],e,s,gg)
var o2C=_mz(z,'image',['class',151,'src',1],[],e,s,gg)
_(b1C,o2C)
var x3C=_n('text')
_rz(z,x3C,'class',153,e,s,gg)
var o4C=_oz(z,154,e,s,gg)
_(x3C,o4C)
_(b1C,x3C)
_(oH,b1C)
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,fE)
_(xC,oD)
_(r,xC)
_ic(x[1],e_,x[0],e,s,r,gg);
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/recommendVideo/index.wxml'] = [$gwx40_XC_0, './pages/recommendVideo/index.wxml'];else __wxAppCode__['pages/recommendVideo/index.wxml'] = $gwx40_XC_0( './pages/recommendVideo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/recommendVideo/index.wxss'] = setCssToHead([".",[1],"recommend-video .",[1],"tab-sticky{background-color:#fff;position:-webkit-sticky;position:sticky;top:0;z-index:99}\n.",[1],"recommend-video .",[1],"video-tab_list{display:inline-block;padding:",[0,24]," ",[0,33],";position:relative;white-space:nowrap}\n.",[1],"recommend-video .",[1],"video-tab .",[1],"video-tab-text{color:#333;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,30],";line-height:",[0,42],";margin-right:",[0,56],";position:relative}\n.",[1],"recommend-video .",[1],"video-tab .",[1],"video-tab-text:last-of-type{margin-right:0}\n.",[1],"recommend-video .",[1],"video-tab .",[1],"video-tab-text.",[1],"active{color:#f03d37;font-family:PingFangSC-Medium;font-weight:500}\n.",[1],"recommend-video .",[1],"video-tab_line{background-color:#f03d37;border-radius:",[0,200],";bottom:0;height:",[0,6],";left:0;position:absolute;width:",[0,52],"}\n.",[1],"recommend-video .",[1],"video-list{will-change:transform}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item{background:#fff;display:-webkit-flex;display:flex;padding:",[0,30],";position:relative}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item::after{background-color:#e8e8e8;bottom:0;box-sizing:border-box;content:\x22\x22;height:",[0,2],";left:",[0,30],";position:absolute;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item_bg{height:",[0,140],";position:relative;width:",[0,248],";z-index:0}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item_play{height:",[0,40],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,40],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-mask{height:100%;left:0;position:absolute;top:0;width:100%;z-index:-2}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-shade{background:rgba(0,0,0,.7);height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-msg{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-left:",[0,20],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-msg_title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,46],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-msg_eye{height:",[0,20],";width:",[0,24],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-msg_number{color:#999;font-size:",[0,24],";line-height:",[0,34],";margin-left:",[0,10],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-user{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-top:",[0,12],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-user .",[1],"user-avatar{border-radius:50%;height:",[0,28],";width:",[0,28],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item .",[1],"video-user .",[1],"user-nick{color:#666;font-size:",[0,26],";margin-left:",[0,8],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item_tag{background:rgba(0,0,0,.75);border-radius:",[0,4],";color:#fff;font-size:",[0,18],";left:",[0,6],";line-height:",[0,18],";padding:",[0,6]," ",[0,8],";position:absolute;top:",[0,6],"}\n.",[1],"recommend-video .",[1],"video-list .",[1],"video-item_time{bottom:",[0,8],";color:#fff;font-size:",[0,22],";left:",[0,14],";position:absolute}\n.",[1],"recommend-video .",[1],"more-video{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:",[0,88]," 0}\n.",[1],"recommend-video .",[1],"more-video_text{color:#666;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"recommend-video .",[1],"more-video_btn{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#fb3333,#ff5269);border-radius:",[0,50],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;height:",[0,88],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,30],";width:",[0,490],"}\n.",[1],"recommend-video .",[1],"more-video_btn_pre{background-color:#3c9fe6;background-image:none;box-shadow:0 3px 6px 0 rgba(51,189,251,.3)}\n.",[1],"recommend-video .",[1],"video-score{-webkit-align-items:center;align-items:center;background-image:linear-gradient(180deg,#fff,#f6f6f6);-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,24]," ",[0,30],"}\n.",[1],"recommend-video .",[1],"video-score,.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg{display:-webkit-flex;display:flex}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_sub{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_img{border-radius:",[0,4],";height:",[0,116],";margin-right:",[0,24],";width:",[0,84],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_title{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;line-height:",[0,48],";margin-bottom:",[0,8],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,300],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_subtitle{-webkit-align-items:center;align-items:center;color:#666;display:-webkit-flex;display:flex;font-size:",[0,26],";line-height:",[0,36],";margin-right:",[0,8],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_score{margin-left:",[0,8],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_score,.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_want{color:#faaf00;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,36],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-msg_want{margin-right:",[0,8],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,40],";box-shadow:0 0 6px 0 rgba(0,0,0,.06);display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-right:",[0,16],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_img{border-radius:50%;height:",[0,60],";width:",[0,60],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_scored{margin-left:",[0,14],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_scored .",[1],"video-my-text{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_scored .",[1],"video-my-score{color:#ffa016;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,34],";margin-left:",[0,10],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_seen{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-left:",[0,14],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_seen .",[1],"video-my-text{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my_seen .",[1],"video-my-score{color:#f03d37;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my .",[1],"video-my-arrow{background-color:#e8e8e8;display:inline-block;height:",[0,32],";margin:0 ",[0,18],";position:relative;width:",[0,1],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-my .",[1],"video-my-arrow::after{background:#e8e8e8;box-sizing:border-box;content:\x22\x22;height:",[0,64],";left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:",[0,2],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-drop .",[1],"video-drop-text{background:#faaf00;border-radius:",[0,200],";box-sizing:border-box;color:#fff;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,56],";line-height:",[0,56],";text-align:center;width:",[0,108],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-drop_seen{margin-left:",[0,20],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-drop .",[1],"video-drop-text.",[1],"video-drop-wanted{background-color:#fff;border:",[0,2]," solid #e8e8e8;border-radius:",[0,200],";color:#999;font-family:PingFangSC-Medium;font-weight:500;line-height:",[0,52],"}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-drop .",[1],"video-drop-text.",[1],"video-drop-buy{background:#f03d37}\n.",[1],"recommend-video .",[1],"video-score .",[1],"video-drop .",[1],"video-drop-text.",[1],"video-drop-pre{background:#3c9fe6}\n.",[1],"recommend-video .",[1],"no-video{-webkit-flex:1 1 auto;flex:1 1 auto;height:auto;margin-top:",[0,200],";position:static;z-index:0}\n",],undefined,{path:"./pages/recommendVideo/index.wxss"});
}