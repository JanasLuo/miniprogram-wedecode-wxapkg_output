var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['marvellous/pages/index/index.json'] = {"navigationBarTitleText":"猜一猜","usingComponents":{}};
		__wxAppCode__['marvellous/pages/quizDetails/quizDetails.json'] = {"navigationBarTitleText":"竞猜","usingComponents":{},"enablePullDownRefresh":true};
		__wxAppCode__['marvellous/pages/wode/wode.json'] = {"navigationBarTitleText":"我的竞猜","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['marvellous/chunk_0',['marvellous/pages/index/index',]],['marvellous/chunk_1',['marvellous/pages/quizDetails/quizDetails',]],['marvellous/chunk_2',['marvellous/pages/wode/wode',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx2();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();setCssToHead([],undefined,{path:"./marvellous/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/marvellous/');$gwx2_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_0 || [];
function gz$gwx2_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'f6'])
Z([3,'guess'])
Z([3,'content'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'match_photo']])
Z(z[7])
Z([3,'title'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'match_status']],[1,'1']])
Z([3,'state1'])
Z([3,'进行中'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'match_status']],[1,'2']])
Z([3,'state2'])
Z([3,'未开始'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'match_status']],[1,'3']])
Z([3,'state3'])
Z([3,'已结束'])
Z([a,[[6],[[7],[3,'item']],[3,'match_name']]])
Z([3,'../../../image/sign/next.png'])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'zw'])
Z([a,[[7],[3,'zw']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_0=true;
var x=['./marvellous/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_0_1()
var xC=_v()
_(r,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,2,cF,fE,gg)){cI.wxVkey=1
var oJ=_n('view')
var lK=_n('view')
_rz(z,lK,'class',3,cF,fE,gg)
_(oJ,lK)
var aL=_mz(z,'view',['bindtap',4,'class',1,'data-id',2,'data-img',3],[],cF,fE,gg)
var tM=_n('image')
_rz(z,tM,'src',8,cF,fE,gg)
_(aL,tM)
var eN=_n('view')
_rz(z,eN,'class',9,cF,fE,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,10,cF,fE,gg)){bO.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',11,cF,fE,gg)
var fS=_oz(z,12,cF,fE,gg)
_(oR,fS)
_(bO,oR)
}
var oP=_v()
_(eN,oP)
if(_oz(z,13,cF,fE,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',14,cF,fE,gg)
var hU=_oz(z,15,cF,fE,gg)
_(cT,hU)
_(oP,cT)
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,16,cF,fE,gg)){xQ.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',17,cF,fE,gg)
var cW=_oz(z,18,cF,fE,gg)
_(oV,cW)
_(xQ,oV)
}
var oX=_n('view')
var lY=_oz(z,19,cF,fE,gg)
_(oX,lY)
_(eN,oX)
var aZ=_n('image')
_rz(z,aZ,'src',20,cF,fE,gg)
_(eN,aZ)
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(aL,eN)
_(oJ,aL)
_(cI,oJ)
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,0,oD,e,s,gg,xC,'item','index','index')
var t1=_n('view')
_rz(z,t1,'class',21,e,s,gg)
_(r,t1)
var oB=_v()
_(r,oB)
if(_oz(z,22,e,s,gg)){oB.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',23,e,s,gg)
var b3=_oz(z,24,e,s,gg)
_(e2,b3)
_(oB,e2)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['marvellous/pages/index/index.wxml'] = [$gwx2_XC_0, './marvellous/pages/index/index.wxml'];else __wxAppCode__['marvellous/pages/index/index.wxml'] = $gwx2_XC_0( './marvellous/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['marvellous/pages/index/index.wxss'] = setCssToHead([".",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"content{margin:",[0,25],"}\n.",[1],"content wx-image{border-radius:",[0,6],";height:",[0,370],";width:",[0,700],"}\n.",[1],"title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,50],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"title wx-view{font-size:",[0,30],"}\n.",[1],"title wx-image{height:",[0,50],";width:",[0,50],"}\n.",[1],"state1{background:#2ab08b}\n.",[1],"state1,.",[1],"state2{border-radius:",[0,6],";color:#fff;text-align:center;width:",[0,130],"}\n.",[1],"state2{background:#ffd206}\n.",[1],"state3{background:#cdcdcd;border-radius:",[0,6],";color:#fff;width:",[0,130],"}\n.",[1],"state3,.",[1],"zw{text-align:center}\n.",[1],"zw{font-size:",[0,30],";margin-top:",[0,100],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./marvellous/pages/index/index.wxss:1:340)",{path:"./marvellous/pages/index/index.wxss"});
}$gwx2_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_1 || [];
function gz$gwx2_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([3,'box'])
Z([3,'当前未授权'])
Z([3,'zaiyici'])
Z([3,'btn-sq'])
Z([3,'getUserInfo'])
Z([3,'点击授权'])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([3,'f6'])
Z([3,'content'])
Z([[7],[3,'imgUrl']])
Z([3,'nav'])
Z([3,'switch'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'1']],[1,'select'],[1,'']])
Z([3,'1'])
Z([3,'单场竞猜'])
Z(z[12])
Z([[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'2']],[1,'select'],[1,'']])
Z([3,'2'])
Z([3,'冠军竞猜'])
Z(z[8])
Z([[2,'==='],[[7],[3,'type']],[1,'1']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'zw'])
Z([a,[[7],[3,'zw']]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'match_odds_box'])
Z([3,'match_odds'])
Z([3,'player'])
Z([3,'player_id'])
Z([a,[3,'ID.'],[[6],[[7],[3,'item']],[3,'player_id1']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'player1_result']],[1,'1']])
Z([3,'wjx'])
Z([3,'../../image/stars.png'])
Z([3,'tongxiang'])
Z([[6],[[7],[3,'item']],[3,'player_photo']])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'player_name']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z([3,'jiazhu'])
Z([a,[3,'已投:'],[[6],[[7],[3,'item']],[3,'credit1']],[3,'分']])
Z([3,'popup'])
Z([[6],[[7],[3,'item']],[3,'player_id1']])
Z([[6],[[7],[3,'item']],[3,'race_id']])
Z([3,'加注'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']],[[2,'==='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z(z[42])
Z([3,'btn'])
Z(z[43])
Z(z[44])
Z([3,'投 注'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']],[[2,'==='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z([3,'btn btn2'])
Z(z[51])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z(z[40])
Z([a,z[41][1],z[41][2],z[41][3]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']],[[2,'==='],[[6],[[7],[3,'item']],[3,'player1_result']],[1,'1']]])
Z([3,'../../image/smilingFace.png'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']],[[2,'==='],[[6],[[7],[3,'item']],[3,'player1_result']],[1,'2']]])
Z([3,'../../image/cryingFace.png'])
Z([3,'odds'])
Z([3,'vs'])
Z([3,'vs'])
Z([3,'text'])
Z([3,'赔付比率'])
Z([3,'ratio'])
Z([a,[[6],[[7],[3,'item']],[3,'player_ratio1']],[3,' : '],[[6],[[7],[3,'item']],[3,'player_ratio2']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']])
Z([3,'time'])
Z([a,[[6],[[7],[3,'item']],[3,'race_time']],[3,'前']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']])
Z(z[70])
Z([3,'已结束'])
Z(z[29])
Z(z[30])
Z([a,z[31][1],[[6],[[7],[3,'item']],[3,'player_id2']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'player2_result']],[1,'1']])
Z(z[33])
Z(z[34])
Z(z[35])
Z([[6],[[7],[3,'item']],[3,'player_photos']])
Z(z[37])
Z([a,[[6],[[7],[3,'item']],[3,'jh']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']]])
Z(z[40])
Z([a,z[41][1],[[6],[[7],[3,'item']],[3,'credit2']],z[41][3]])
Z(z[42])
Z([[6],[[7],[3,'item']],[3,'player_id2']])
Z(z[44])
Z(z[45])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']],[[2,'==='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']]])
Z(z[42])
Z(z[48])
Z(z[89])
Z(z[44])
Z(z[51])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']],[[2,'==='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']]])
Z(z[53])
Z(z[51])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']]])
Z(z[40])
Z([a,z[41][1],z[87][2],z[41][3]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']],[[2,'==='],[[6],[[7],[3,'item']],[3,'player2_result']],[1,'1']]])
Z(z[59])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit2']],[1,'0']],[[2,'==='],[[6],[[7],[3,'item']],[3,'player2_result']],[1,'2']]])
Z(z[61])
Z(z[8])
Z([3,'event'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'1']],[1,'select1'],[1,'']])
Z(z[14])
Z([3,'男单'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'2']],[1,'select1'],[1,'']])
Z(z[18])
Z([3,'女单'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'3']],[1,'select1'],[1,'']])
Z([3,'3'])
Z([3,'男双'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'4']],[1,'select1'],[1,'']])
Z([3,'4'])
Z([3,'女双'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'5']],[1,'select1'],[1,'']])
Z([3,'5'])
Z([3,'混双'])
Z(z[109])
Z([[2,'?:'],[[2,'==='],[[7],[3,'eventType']],[1,'6']],[1,'select1'],[1,'']])
Z([3,'6'])
Z([3,'团体'])
Z([[2,'==='],[[6],[[7],[3,'list1']],[3,'length']],[1,0]])
Z(z[23])
Z([a,[[7],[3,'zw1']]])
Z([3,'candidates'])
Z([[7],[3,'list1']])
Z(z[26])
Z([3,'candidates_details_box'])
Z([3,'candidates_details'])
Z([3,'candidates_id'])
Z([a,z[31][1],z[31][2]])
Z(z[32])
Z([3,'trophy'])
Z([3,'../../image/trophy.png'])
Z([3,'candidates_tx'])
Z(z[36])
Z([3,'candidates_name'])
Z([a,z[38][1]])
Z([3,'candidates_bottom'])
Z(z[69])
Z([a,z[71][1],z[71][2]])
Z(z[72])
Z(z[74])
Z([3,'bei'])
Z([a,[3,'赔付 : '],z[68][1],[3,'倍']])
Z(z[46])
Z(z[42])
Z([3,'btn1'])
Z(z[43])
Z(z[44])
Z(z[51])
Z(z[39])
Z([3,'jiazhu1'])
Z([a,z[41][1],z[41][2],z[41][3]])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[52])
Z([3,'btn1 btn2'])
Z(z[51])
Z(z[55])
Z(z[165])
Z([a,z[41][1],z[41][2],z[41][3]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'player1_result']],[1,'1']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z(z[59])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'player1_result']],[1,'0']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'credit1']],[1,'0']]])
Z(z[61])
Z([3,'true'])
Z([3,'tc'])
Z([a,[3,'display:'],[[7],[3,'dis']],[3,';']])
Z([3,'tc_box'])
Z([3,'close'])
Z([3,'../../../image/close.png'])
Z([3,'tc_title'])
Z([3,'竞猜押注'])
Z([3,'balance'])
Z([a,[3,'积分余额：'],[[7],[3,'integral1']]])
Z([3,'showHelpJf'])
Z([3,'mini'])
Z([3,'margin-left:100rpx;'])
Z([3,'如何获取积分'])
Z([3,'betting'])
Z([3,'投注积分：'])
Z([3,'key'])
Z([3,'不能大于积分余额'])
Z([3,'number'])
Z([[7],[3,'value']])
Z([3,'btns'])
Z([3,'whole'])
Z([3,'全部押注'])
Z([3,'confirm'])
Z([3,'确认'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_1=true;
var x=['./marvellous/pages/quizDetails/quizDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_1_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',1,e,s,gg)
var c8=_n('view')
var h9=_oz(z,2,e,s,gg)
_(c8,h9)
_(f7,c8)
var o0=_mz(z,'button',['bindgetuserinfo',3,'class',1,'openType',2],[],e,s,gg)
var cAB=_oz(z,6,e,s,gg)
_(o0,cAB)
_(f7,o0)
_(x5,f7)
}
var o6=_v()
_(r,o6)
if(_oz(z,7,e,s,gg)){o6.wxVkey=1
var oBB=_n('view')
var aDB=_n('view')
_rz(z,aDB,'class',8,e,s,gg)
_(oBB,aDB)
var tEB=_n('view')
_rz(z,tEB,'class',9,e,s,gg)
var eFB=_n('image')
_rz(z,eFB,'src',10,e,s,gg)
_(tEB,eFB)
var bGB=_n('view')
_rz(z,bGB,'class',11,e,s,gg)
var oHB=_mz(z,'view',['bindtap',12,'class',1,'data-type',2],[],e,s,gg)
var xIB=_oz(z,15,e,s,gg)
_(oHB,xIB)
_(bGB,oHB)
var oJB=_mz(z,'view',['bindtap',16,'class',1,'data-type',2],[],e,s,gg)
var fKB=_oz(z,19,e,s,gg)
_(oJB,fKB)
_(bGB,oJB)
_(tEB,bGB)
_(oBB,tEB)
var cLB=_n('view')
_rz(z,cLB,'class',20,e,s,gg)
_(oBB,cLB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,21,e,s,gg)){lCB.wxVkey=1
var hMB=_n('view')
var oNB=_v()
_(hMB,oNB)
if(_oz(z,22,e,s,gg)){oNB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',23,e,s,gg)
var oPB=_oz(z,24,e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
}
else{oNB.wxVkey=2
var lQB=_v()
_(oNB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_n('view')
_rz(z,xWB,'class',27,eTB,tSB,gg)
var oXB=_n('view')
_rz(z,oXB,'class',28,eTB,tSB,gg)
var fYB=_n('view')
var o4B=_n('view')
_rz(z,o4B,'class',29,eTB,tSB,gg)
var a6B=_n('view')
_rz(z,a6B,'class',30,eTB,tSB,gg)
var t7B=_oz(z,31,eTB,tSB,gg)
_(a6B,t7B)
_(o4B,a6B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,32,eTB,tSB,gg)){l5B.wxVkey=1
var e8B=_mz(z,'image',['class',33,'src',1],[],eTB,tSB,gg)
_(l5B,e8B)
}
var b9B=_mz(z,'image',['class',35,'src',1],[],eTB,tSB,gg)
_(o4B,b9B)
var o0B=_n('view')
_rz(z,o0B,'class',37,eTB,tSB,gg)
var xAC=_oz(z,38,eTB,tSB,gg)
_(o0B,xAC)
_(o4B,o0B)
l5B.wxXCkey=1
_(fYB,o4B)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,39,eTB,tSB,gg)){cZB.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',40,eTB,tSB,gg)
var fCC=_n('view')
var cDC=_oz(z,41,eTB,tSB,gg)
_(fCC,cDC)
_(oBC,fCC)
var hEC=_mz(z,'view',['bindtap',42,'data-pid',1,'data-rid',2],[],eTB,tSB,gg)
var oFC=_oz(z,45,eTB,tSB,gg)
_(hEC,oFC)
_(oBC,hEC)
_(cZB,oBC)
}
var h1B=_v()
_(fYB,h1B)
if(_oz(z,46,eTB,tSB,gg)){h1B.wxVkey=1
var cGC=_mz(z,'view',['bindtap',47,'class',1,'data-pid',2,'data-rid',3],[],eTB,tSB,gg)
var oHC=_oz(z,51,eTB,tSB,gg)
_(cGC,oHC)
_(h1B,cGC)
}
var o2B=_v()
_(fYB,o2B)
if(_oz(z,52,eTB,tSB,gg)){o2B.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',53,eTB,tSB,gg)
var aJC=_oz(z,54,eTB,tSB,gg)
_(lIC,aJC)
_(o2B,lIC)
}
var c3B=_v()
_(fYB,c3B)
if(_oz(z,55,eTB,tSB,gg)){c3B.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',56,eTB,tSB,gg)
var oNC=_n('view')
var xOC=_oz(z,57,eTB,tSB,gg)
_(oNC,xOC)
_(tKC,oNC)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,58,eTB,tSB,gg)){eLC.wxVkey=1
var oPC=_n('image')
_rz(z,oPC,'src',59,eTB,tSB,gg)
_(eLC,oPC)
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,60,eTB,tSB,gg)){bMC.wxVkey=1
var fQC=_n('image')
_rz(z,fQC,'src',61,eTB,tSB,gg)
_(bMC,fQC)
}
eLC.wxXCkey=1
bMC.wxXCkey=1
_(c3B,tKC)
}
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
c3B.wxXCkey=1
_(oXB,fYB)
var cRC=_n('view')
_rz(z,cRC,'class',62,eTB,tSB,gg)
var cUC=_n('view')
_rz(z,cUC,'class',63,eTB,tSB,gg)
var oVC=_oz(z,64,eTB,tSB,gg)
_(cUC,oVC)
_(cRC,cUC)
var lWC=_n('view')
_rz(z,lWC,'class',65,eTB,tSB,gg)
var aXC=_oz(z,66,eTB,tSB,gg)
_(lWC,aXC)
_(cRC,lWC)
var tYC=_n('view')
_rz(z,tYC,'class',67,eTB,tSB,gg)
var eZC=_oz(z,68,eTB,tSB,gg)
_(tYC,eZC)
_(cRC,tYC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,69,eTB,tSB,gg)){hSC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',70,eTB,tSB,gg)
var o2C=_oz(z,71,eTB,tSB,gg)
_(b1C,o2C)
_(hSC,b1C)
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,72,eTB,tSB,gg)){oTC.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',73,eTB,tSB,gg)
var o4C=_oz(z,74,eTB,tSB,gg)
_(x3C,o4C)
_(oTC,x3C)
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(oXB,cRC)
var f5C=_n('view')
var o0C=_n('view')
_rz(z,o0C,'class',75,eTB,tSB,gg)
var aBD=_n('view')
_rz(z,aBD,'class',76,eTB,tSB,gg)
var tCD=_oz(z,77,eTB,tSB,gg)
_(aBD,tCD)
_(o0C,aBD)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,78,eTB,tSB,gg)){lAD.wxVkey=1
var eDD=_mz(z,'image',['class',79,'src',1],[],eTB,tSB,gg)
_(lAD,eDD)
}
var bED=_mz(z,'image',['class',81,'src',1],[],eTB,tSB,gg)
_(o0C,bED)
var oFD=_n('view')
_rz(z,oFD,'class',83,eTB,tSB,gg)
var xGD=_oz(z,84,eTB,tSB,gg)
_(oFD,xGD)
_(o0C,oFD)
lAD.wxXCkey=1
_(f5C,o0C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,85,eTB,tSB,gg)){c6C.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',86,eTB,tSB,gg)
var fID=_n('view')
var cJD=_oz(z,87,eTB,tSB,gg)
_(fID,cJD)
_(oHD,fID)
var hKD=_mz(z,'view',['bindtap',88,'data-pid',1,'data-rid',2],[],eTB,tSB,gg)
var oLD=_oz(z,91,eTB,tSB,gg)
_(hKD,oLD)
_(oHD,hKD)
_(c6C,oHD)
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,92,eTB,tSB,gg)){h7C.wxVkey=1
var cMD=_mz(z,'view',['bindtap',93,'class',1,'data-pid',2,'data-rid',3],[],eTB,tSB,gg)
var oND=_oz(z,97,eTB,tSB,gg)
_(cMD,oND)
_(h7C,cMD)
}
var o8C=_v()
_(f5C,o8C)
if(_oz(z,98,eTB,tSB,gg)){o8C.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',99,eTB,tSB,gg)
var aPD=_oz(z,100,eTB,tSB,gg)
_(lOD,aPD)
_(o8C,lOD)
}
var c9C=_v()
_(f5C,c9C)
if(_oz(z,101,eTB,tSB,gg)){c9C.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',102,eTB,tSB,gg)
var oTD=_n('view')
var xUD=_oz(z,103,eTB,tSB,gg)
_(oTD,xUD)
_(tQD,oTD)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,104,eTB,tSB,gg)){eRD.wxVkey=1
var oVD=_n('image')
_rz(z,oVD,'src',105,eTB,tSB,gg)
_(eRD,oVD)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,106,eTB,tSB,gg)){bSD.wxVkey=1
var fWD=_n('image')
_rz(z,fWD,'src',107,eTB,tSB,gg)
_(bSD,fWD)
}
eRD.wxXCkey=1
bSD.wxXCkey=1
_(c9C,tQD)
}
c6C.wxXCkey=1
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
_(oXB,f5C)
_(xWB,oXB)
var cXD=_n('view')
_rz(z,cXD,'class',108,eTB,tSB,gg)
_(xWB,cXD)
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=2
_2z(z,25,aRB,e,s,gg,lQB,'item','index','index')
}
oNB.wxXCkey=1
_(lCB,hMB)
}
else{lCB.wxVkey=2
var hYD=_n('view')
var c1D=_n('view')
_rz(z,c1D,'class',109,e,s,gg)
var o2D=_mz(z,'view',['bindtap',110,'class',1,'data-type',2],[],e,s,gg)
var l3D=_oz(z,113,e,s,gg)
_(o2D,l3D)
_(c1D,o2D)
var a4D=_mz(z,'view',['bindtap',114,'class',1,'data-type',2],[],e,s,gg)
var t5D=_oz(z,117,e,s,gg)
_(a4D,t5D)
_(c1D,a4D)
var e6D=_mz(z,'view',['bindtap',118,'class',1,'data-type',2],[],e,s,gg)
var b7D=_oz(z,121,e,s,gg)
_(e6D,b7D)
_(c1D,e6D)
var o8D=_mz(z,'view',['bindtap',122,'class',1,'data-type',2],[],e,s,gg)
var x9D=_oz(z,125,e,s,gg)
_(o8D,x9D)
_(c1D,o8D)
var o0D=_mz(z,'view',['bindtap',126,'class',1,'data-type',2],[],e,s,gg)
var fAE=_oz(z,129,e,s,gg)
_(o0D,fAE)
_(c1D,o0D)
var cBE=_mz(z,'view',['bindtap',130,'class',1,'data-type',2],[],e,s,gg)
var hCE=_oz(z,133,e,s,gg)
_(cBE,hCE)
_(c1D,cBE)
_(hYD,c1D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,134,e,s,gg)){oZD.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',135,e,s,gg)
var cEE=_oz(z,136,e,s,gg)
_(oDE,cEE)
_(oZD,oDE)
}
else{oZD.wxVkey=2
var oFE=_n('view')
_rz(z,oFE,'class',137,e,s,gg)
var lGE=_v()
_(oFE,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_n('view')
_rz(z,xME,'class',140,eJE,tIE,gg)
var oRE=_n('view')
_rz(z,oRE,'class',141,eJE,tIE,gg)
var oTE=_n('view')
_rz(z,oTE,'class',142,eJE,tIE,gg)
var lUE=_n('view')
var aVE=_oz(z,143,eJE,tIE,gg)
_(lUE,aVE)
_(oTE,lUE)
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,144,eJE,tIE,gg)){cSE.wxVkey=1
var tWE=_mz(z,'image',['class',145,'src',1],[],eJE,tIE,gg)
_(cSE,tWE)
}
var eXE=_mz(z,'image',['class',147,'src',1],[],eJE,tIE,gg)
_(oRE,eXE)
var bYE=_n('view')
_rz(z,bYE,'class',149,eJE,tIE,gg)
var oZE=_oz(z,150,eJE,tIE,gg)
_(bYE,oZE)
_(oRE,bYE)
var x1E=_n('view')
_rz(z,x1E,'class',151,eJE,tIE,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,152,eJE,tIE,gg)){o2E.wxVkey=1
var c4E=_n('view')
var h5E=_oz(z,153,eJE,tIE,gg)
_(c4E,h5E)
_(o2E,c4E)
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,154,eJE,tIE,gg)){f3E.wxVkey=1
var o6E=_n('view')
var c7E=_oz(z,155,eJE,tIE,gg)
_(o6E,c7E)
_(f3E,o6E)
}
var o8E=_n('view')
_rz(z,o8E,'class',156,eJE,tIE,gg)
var l9E=_oz(z,157,eJE,tIE,gg)
_(o8E,l9E)
_(x1E,o8E)
o2E.wxXCkey=1
f3E.wxXCkey=1
_(oRE,x1E)
cSE.wxXCkey=1
_(xME,oRE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,158,eJE,tIE,gg)){oNE.wxVkey=1
var a0E=_mz(z,'view',['bindtap',159,'class',1,'data-pid',2,'data-rid',3],[],eJE,tIE,gg)
var tAF=_oz(z,163,eJE,tIE,gg)
_(a0E,tAF)
_(oNE,a0E)
}
var fOE=_v()
_(xME,fOE)
if(_oz(z,164,eJE,tIE,gg)){fOE.wxVkey=1
var eBF=_n('view')
_rz(z,eBF,'class',165,eJE,tIE,gg)
var bCF=_n('view')
var oDF=_oz(z,166,eJE,tIE,gg)
_(bCF,oDF)
_(eBF,bCF)
var xEF=_mz(z,'view',['bindtap',167,'data-pid',1,'data-rid',2],[],eJE,tIE,gg)
var oFF=_oz(z,170,eJE,tIE,gg)
_(xEF,oFF)
_(eBF,xEF)
_(fOE,eBF)
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,171,eJE,tIE,gg)){cPE.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',172,eJE,tIE,gg)
var cHF=_oz(z,173,eJE,tIE,gg)
_(fGF,cHF)
_(cPE,fGF)
}
var hQE=_v()
_(xME,hQE)
if(_oz(z,174,eJE,tIE,gg)){hQE.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',175,eJE,tIE,gg)
var oLF=_n('view')
var lMF=_oz(z,176,eJE,tIE,gg)
_(oLF,lMF)
_(hIF,oLF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,177,eJE,tIE,gg)){oJF.wxVkey=1
var aNF=_n('image')
_rz(z,aNF,'src',178,eJE,tIE,gg)
_(oJF,aNF)
}
var cKF=_v()
_(hIF,cKF)
if(_oz(z,179,eJE,tIE,gg)){cKF.wxVkey=1
var tOF=_n('image')
_rz(z,tOF,'src',180,eJE,tIE,gg)
_(cKF,tOF)
}
oJF.wxXCkey=1
cKF.wxXCkey=1
_(hQE,hIF)
}
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
hQE.wxXCkey=1
_(bKE,xME)
return bKE
}
lGE.wxXCkey=2
_2z(z,138,aHE,e,s,gg,lGE,'item','index','index')
_(oZD,oFE)
}
oZD.wxXCkey=1
_(lCB,hYD)
}
var ePF=_mz(z,'view',['catchtouchmove',181,'class',1,'style',2],[],e,s,gg)
var bQF=_n('view')
_rz(z,bQF,'class',184,e,s,gg)
var oRF=_mz(z,'image',['bindtap',185,'src',1],[],e,s,gg)
_(bQF,oRF)
var xSF=_n('view')
_rz(z,xSF,'class',187,e,s,gg)
var oTF=_oz(z,188,e,s,gg)
_(xSF,oTF)
_(bQF,xSF)
var fUF=_n('view')
_rz(z,fUF,'class',189,e,s,gg)
var cVF=_oz(z,190,e,s,gg)
_(fUF,cVF)
var hWF=_mz(z,'button',['bindtap',191,'size',1,'style',2],[],e,s,gg)
var oXF=_oz(z,194,e,s,gg)
_(hWF,oXF)
_(fUF,hWF)
_(bQF,fUF)
var cYF=_n('view')
_rz(z,cYF,'class',195,e,s,gg)
var oZF=_n('text')
var l1F=_oz(z,196,e,s,gg)
_(oZF,l1F)
_(cYF,oZF)
var a2F=_mz(z,'input',['bindinput',197,'placeholder',1,'type',2,'value',3],[],e,s,gg)
_(cYF,a2F)
_(bQF,cYF)
var t3F=_n('view')
_rz(z,t3F,'class',201,e,s,gg)
var e4F=_n('view')
_rz(z,e4F,'bindtap',202,e,s,gg)
var b5F=_oz(z,203,e,s,gg)
_(e4F,b5F)
_(t3F,e4F)
var o6F=_n('view')
_rz(z,o6F,'bindtap',204,e,s,gg)
var x7F=_oz(z,205,e,s,gg)
_(o6F,x7F)
_(t3F,o6F)
_(bQF,t3F)
_(ePF,bQF)
_(oBB,ePF)
lCB.wxXCkey=1
_(o6,oBB)
}
x5.wxXCkey=1
o6.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['marvellous/pages/quizDetails/quizDetails.wxml'] = [$gwx2_XC_1, './marvellous/pages/quizDetails/quizDetails.wxml'];else __wxAppCode__['marvellous/pages/quizDetails/quizDetails.wxml'] = $gwx2_XC_1( './marvellous/pages/quizDetails/quizDetails.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['marvellous/pages/quizDetails/quizDetails.wxss'] = setCssToHead([".",[1],"f6{background-color:#f6f6f6;height:",[0,26],";width:100%}\n.",[1],"content wx-image{border-radius:",[0,12],";height:",[0,370],";margin:",[0,25]," ",[0,25]," 0;width:",[0,700],"}\n.",[1],"nav{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"nav wx-view{border-bottom:",[0,5]," solid #ebebeb;color:#999;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";text-align:center;width:50%}\n.",[1],"nav .",[1],"select{border-color:#2ab08b;color:#2ab08b}\n.",[1],"match_odds{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,50]," ",[0,25],"}\n.",[1],"player{border:1px solid #ebebeb;border-radius:",[0,12],";height:",[0,290],";position:relative;width:",[0,234],"}\n.",[1],"player_id{color:#666;font-size:",[0,30],";margin-left:",[0,16],";margin-top:",[0,10],"}\n.",[1],"player .",[1],"tongxiang{height:",[0,150],";margin:",[0,12]," ",[0,56]," ",[0,8],";width:",[0,120],"}\n.",[1],"wjx{height:",[0,40],";position:absolute;right:",[0,10],";top:",[0,10],";width:",[0,40],"}\n.",[1],"name{color:#858585;font-size:",[0,26],";text-align:center}\n.",[1],"btn{background:#2ab08b;border-radius:",[0,12],";color:#fff;font-size:",[0,30],";text-align:center}\n.",[1],"btn,.",[1],"jiazhu{height:",[0,62],";line-height:",[0,62],";margin-top:",[0,15],";width:",[0,236],"}\n.",[1],"jiazhu{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,26],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"jiazhu wx-view:nth-of-type(1){background:#eaf7f4;border:1px solid #e2f4ef;border-radius:",[0,12],";color:#2ab08b;padding:0 ",[0,10],"}\n.",[1],"jiazhu wx-view:nth-of-type(2){background:#2ab08b;border-radius:",[0,12],";color:#fff;padding:0 ",[0,7],"}\n.",[1],"jiazhu wx-image{height:",[0,50],";width:",[0,50],"}\n.",[1],"odds wx-view{color:#666;font-size:",[0,30],";text-align:center}\n.",[1],"odds .",[1],"vs{color:#2ab08b;font-size:",[0,48],";font-weight:700}\n.",[1],"odds .",[1],"ratio{color:#fda346;font-weight:700}\n.",[1],"odds .",[1],"time{color:#adadad;font-size:",[0,28],"}\n.",[1],"event{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,25],"}\n.",[1],"event wx-view{background:#f6f6f6;border-radius:",[0,8],";color:#2ab08b;font-size:",[0,30],";line-height:",[0,30],";margin-left:",[0,18],";padding:",[0,20]," ",[0,30],";text-align:center}\n.",[1],"event wx-view:nth-of-type(1){margin-left:0}\n.",[1],"event wx-view:nth-last-of-type(1){margin-left:0;margin-top:",[0,10],"}\n.",[1],"event .",[1],"select1{background:#2ab08b;color:#fff}\n.",[1],"candidates{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,25]," ",[0,25]," ",[0,10],"}\n.",[1],"candidates_details_box{margin-bottom:",[0,55],";width:48%}\n.",[1],"candidates_details{border:1px solid #ebebeb;border-radius:",[0,12],";font-size:",[0,30],";position:relative}\n.",[1],"candidates_id{border-bottom:1px solid #ccc;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:0 ",[0,18],"}\n.",[1],"candidates_id wx-view{color:#666;line-height:",[0,30],";padding:",[0,10]," 0}\n.",[1],"candidates_id wx-view:nth-of-type(2){-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"candidates_id wx-view:nth-of-type(2) wx-image{height:",[0,30],";margin-right:",[0,5],";width:",[0,30],"}\n.",[1],"candidates_id wx-view:nth-of-type(2) wx-text{color:#fda346}\n.",[1],"candidates_tx{height:",[0,292],";margin:",[0,35]," ",[0,52]," ",[0,20],";width:",[0,232],"}\n.",[1],"trophy{height:",[0,50],";position:absolute;right:",[0,5],";top:",[0,55],";width:",[0,50],"}\n.",[1],"candidates_name{color:#666;line-height:",[0,30],";text-align:center}\n.",[1],"candidates_bottom{-webkit-align-items:center;align-items:center;color:#a7a7a7;display:-webkit-flex;display:flex;font-size:",[0,24],";-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,20]," ",[0,18]," ",[0,15],"}\n.",[1],"candidates_bottom .",[1],"bei{text-align:right;width:",[0,150],"}\n.",[1],"jiazhu1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,26],";height:",[0,62],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,62],";margin-top:",[0,15],";width:100%}\n.",[1],"jiazhu1 wx-view:nth-of-type(1){background:#eaf7f4;border:1px solid #e2f4ef;border-radius:",[0,12],";color:#2ab08b;padding:0 ",[0,20],"}\n.",[1],"jiazhu1 wx-view:nth-of-type(2){background:#2ab08b;border-radius:",[0,12],";color:#fff;padding:0 ",[0,7],"}\n.",[1],"jiazhu1 wx-image{height:",[0,50],";width:",[0,50],"}\n.",[1],"btn1{background:#2ab08b;border-radius:",[0,12],";color:#fff;font-size:",[0,30],";height:",[0,62],";line-height:",[0,62],";margin-top:",[0,15],";text-align:center;width:100%}\n.",[1],"btn2{background:#ccc}\n.",[1],"tc{background:rgba(0,0,0,.8);height:100%;position:fixed;top:0;width:100%}\n.",[1],"tc_box{background:#fff;border-radius:",[0,12],";margin:50% ",[0,25],";padding-bottom:",[0,25],";position:relative}\n.",[1],"tc_title{font-size:",[0,38],";padding:",[0,25]," 0;text-align:center}\n.",[1],"tc_box wx-image{height:",[0,40],";position:absolute;right:",[0,10],";top:",[0,10],";width:",[0,40],"}\n.",[1],"balance{font-size:",[0,30],";margin:0 ",[0,50],"}\n.",[1],"betting{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,30],";margin:",[0,25]," ",[0,50],"}\n.",[1],"betting wx-input{border:1px solid #797979;border-radius:",[0,12],";padding:",[0,15]," ",[0,10],"}\n.",[1],"btns{display:-webkit-flex;display:flex;font-size:",[0,30],";-webkit-justify-content:space-between;justify-content:space-between;margin:0 ",[0,50],"}\n.",[1],"btns wx-view{background:#2ab08b;border-radius:",[0,12],";color:#fff;height:",[0,80],";line-height:",[0,80],";text-align:center;width:",[0,230],"}\n.",[1],"box wx-view{margin:",[0,100]," 0;text-align:center;width:100%}\n.",[1],"btn-sq{background:#2ab08b;color:#fff;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],";margin:0 ",[0,25],"}\n.",[1],"zw{margin:",[0,50]," 0;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./marvellous/pages/quizDetails/quizDetails.wxss:1:5039)",{path:"./marvellous/pages/quizDetails/quizDetails.wxss"});
}$gwx2_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_2 || [];
function gz$gwx2_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([3,'tab'])
Z(z[1])
Z([[2,'?:'],[[2,'=='],[[7],[3,'isTrue']],[1,1]],[1,'active'],[1,'']])
Z([3,'1'])
Z([3,'单场竞猜'])
Z(z[1])
Z([[2,'?:'],[[2,'=='],[[7],[3,'isTrue']],[1,2]],[1,'active'],[1,'']])
Z([3,'2'])
Z([3,'冠军竞猜'])
Z([3,'keys'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[2,'=='],[[7],[3,'isTrue']],[1,'1']])
Z([3,'table'])
Z([3,'thead table_box'])
Z([a,[[2,'+'],[[7],[3,'keys']],[1,1]]])
Z([a,[[6],[[7],[3,'item']],[3,'player_id1name']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'vote_playerid']],[[6],[[7],[3,'item']],[3,'player_id1']]])
Z([3,'(胜)'])
Z([a,[3,'VS'],[[6],[[7],[3,'item']],[3,'player_id2name']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'vote_playerid']],[[6],[[7],[3,'item']],[3,'player_id2']]])
Z(z[19])
Z([a,[3,'投注:'],[[6],[[7],[3,'item']],[3,'credit_detail']],[3,'分']])
Z([3,'tbody tbody_hui table_box'])
Z([3,'状态'])
Z([a,[3,'比赛时间：'],[[6],[[7],[3,'item']],[3,'race_time']]])
Z([a,[[6],[[7],[3,'item']],[3,'player_result_name']]])
Z([3,'tbody table_box'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'1']])
Z([3,'green'])
Z([3,'已开始'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'race_status']],[1,'2']])
Z([3,'已结束'])
Z([a,[3,'投注时间：'],[[6],[[7],[3,'item']],[3,'create_time']]])
Z([a,[3,'赔付比率：'],[[6],[[7],[3,'item']],[3,'player_ratio1']],[3,':'],[[6],[[7],[3,'item']],[3,'player_ratio2']]])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[2,'=='],[[7],[3,'isTrue']],[1,'2']])
Z(z[14])
Z(z[15])
Z([a,z[16][1]])
Z([a,[[6],[[7],[3,'item']],[3,'vote_playername']]])
Z([a,z[23][1],z[23][2],z[23][3]])
Z(z[24])
Z(z[25])
Z([a,z[26][1],z[26][2]])
Z([a,z[27][1]])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([a,z[34][1],z[34][2]])
Z([a,z[35][1],z[35][2],[3,'倍']])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'zw'])
Z([a,[[7],[3,'noData']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_2=true;
var x=['./marvellous/pages/wode/wode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_2_1()
var f9F=_n('view')
_rz(z,f9F,'class',0,e,s,gg)
var hAG=_n('view')
_rz(z,hAG,'class',1,e,s,gg)
var oBG=_mz(z,'text',['bindtap',2,'class',1,'data-tab',2],[],e,s,gg)
var cCG=_oz(z,5,e,s,gg)
_(oBG,cCG)
_(hAG,oBG)
var oDG=_mz(z,'text',['bindtap',6,'class',1,'data-tab',2],[],e,s,gg)
var lEG=_oz(z,9,e,s,gg)
_(oDG,lEG)
_(hAG,oDG)
_(f9F,hAG)
var aFG=_v()
_(f9F,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_v()
_(oJG,oLG)
if(_oz(z,13,bIG,eHG,gg)){oLG.wxVkey=1
var fMG=_n('view')
_rz(z,fMG,'class',14,bIG,eHG,gg)
var cNG=_n('view')
_rz(z,cNG,'class',15,bIG,eHG,gg)
var hOG=_n('text')
var oPG=_oz(z,16,bIG,eHG,gg)
_(hOG,oPG)
_(cNG,hOG)
var cQG=_n('text')
var aTG=_oz(z,17,bIG,eHG,gg)
_(cQG,aTG)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,18,bIG,eHG,gg)){oRG.wxVkey=1
var tUG=_n('text')
var eVG=_oz(z,19,bIG,eHG,gg)
_(tUG,eVG)
_(oRG,tUG)
}
var bWG=_oz(z,20,bIG,eHG,gg)
_(cQG,bWG)
var lSG=_v()
_(cQG,lSG)
if(_oz(z,21,bIG,eHG,gg)){lSG.wxVkey=1
var oXG=_n('text')
var xYG=_oz(z,22,bIG,eHG,gg)
_(oXG,xYG)
_(lSG,oXG)
}
oRG.wxXCkey=1
lSG.wxXCkey=1
_(cNG,cQG)
var oZG=_n('text')
var f1G=_oz(z,23,bIG,eHG,gg)
_(oZG,f1G)
_(cNG,oZG)
_(fMG,cNG)
var c2G=_n('view')
_rz(z,c2G,'class',24,bIG,eHG,gg)
var h3G=_n('text')
var o4G=_oz(z,25,bIG,eHG,gg)
_(h3G,o4G)
_(c2G,h3G)
var c5G=_n('text')
var o6G=_oz(z,26,bIG,eHG,gg)
_(c5G,o6G)
_(c2G,c5G)
var l7G=_n('text')
var a8G=_oz(z,27,bIG,eHG,gg)
_(l7G,a8G)
_(c2G,l7G)
_(fMG,c2G)
var t9G=_n('view')
_rz(z,t9G,'class',28,bIG,eHG,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,29,bIG,eHG,gg)){e0G.wxVkey=1
var oBH=_n('text')
_rz(z,oBH,'class',30,bIG,eHG,gg)
var xCH=_oz(z,31,bIG,eHG,gg)
_(oBH,xCH)
_(e0G,oBH)
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,32,bIG,eHG,gg)){bAH.wxVkey=1
var oDH=_n('text')
var fEH=_oz(z,33,bIG,eHG,gg)
_(oDH,fEH)
_(bAH,oDH)
}
var cFH=_n('text')
var hGH=_oz(z,34,bIG,eHG,gg)
_(cFH,hGH)
_(t9G,cFH)
var oHH=_n('text')
var cIH=_oz(z,35,bIG,eHG,gg)
_(oHH,cIH)
_(t9G,oHH)
e0G.wxXCkey=1
bAH.wxXCkey=1
_(fMG,t9G)
_(oLG,fMG)
}
oLG.wxXCkey=1
return oJG
}
aFG.wxXCkey=2
_2z(z,12,tGG,e,s,gg,aFG,'item','keys','')
var oJH=_v()
_(f9F,oJH)
var lKH=function(tMH,aLH,eNH,gg){
var oPH=_v()
_(eNH,oPH)
if(_oz(z,39,tMH,aLH,gg)){oPH.wxVkey=1
var xQH=_n('view')
_rz(z,xQH,'class',40,tMH,aLH,gg)
var oRH=_n('view')
_rz(z,oRH,'class',41,tMH,aLH,gg)
var fSH=_n('text')
var cTH=_oz(z,42,tMH,aLH,gg)
_(fSH,cTH)
_(oRH,fSH)
var hUH=_n('text')
var oVH=_oz(z,43,tMH,aLH,gg)
_(hUH,oVH)
_(oRH,hUH)
var cWH=_n('text')
var oXH=_oz(z,44,tMH,aLH,gg)
_(cWH,oXH)
_(oRH,cWH)
_(xQH,oRH)
var lYH=_n('view')
_rz(z,lYH,'class',45,tMH,aLH,gg)
var aZH=_n('text')
var t1H=_oz(z,46,tMH,aLH,gg)
_(aZH,t1H)
_(lYH,aZH)
var e2H=_n('text')
var b3H=_oz(z,47,tMH,aLH,gg)
_(e2H,b3H)
_(lYH,e2H)
var o4H=_n('text')
var x5H=_oz(z,48,tMH,aLH,gg)
_(o4H,x5H)
_(lYH,o4H)
_(xQH,lYH)
var o6H=_n('view')
_rz(z,o6H,'class',49,tMH,aLH,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,50,tMH,aLH,gg)){f7H.wxVkey=1
var h9H=_n('text')
_rz(z,h9H,'class',51,tMH,aLH,gg)
var o0H=_oz(z,52,tMH,aLH,gg)
_(h9H,o0H)
_(f7H,h9H)
}
var c8H=_v()
_(o6H,c8H)
if(_oz(z,53,tMH,aLH,gg)){c8H.wxVkey=1
var cAI=_n('text')
var oBI=_oz(z,54,tMH,aLH,gg)
_(cAI,oBI)
_(c8H,cAI)
}
var lCI=_n('text')
var aDI=_oz(z,55,tMH,aLH,gg)
_(lCI,aDI)
_(o6H,lCI)
var tEI=_n('text')
var eFI=_oz(z,56,tMH,aLH,gg)
_(tEI,eFI)
_(o6H,tEI)
f7H.wxXCkey=1
c8H.wxXCkey=1
_(xQH,o6H)
_(oPH,xQH)
}
oPH.wxXCkey=1
return eNH
}
oJH.wxXCkey=2
_2z(z,38,lKH,e,s,gg,oJH,'item','keys','')
var c0F=_v()
_(f9F,c0F)
if(_oz(z,57,e,s,gg)){c0F.wxVkey=1
var bGI=_n('view')
_rz(z,bGI,'class',58,e,s,gg)
var oHI=_oz(z,59,e,s,gg)
_(bGI,oHI)
_(c0F,bGI)
}
c0F.wxXCkey=1
_(r,f9F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['marvellous/pages/wode/wode.wxml'] = [$gwx2_XC_2, './marvellous/pages/wode/wode.wxml'];else __wxAppCode__['marvellous/pages/wode/wode.wxml'] = $gwx2_XC_2( './marvellous/pages/wode/wode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['marvellous/pages/wode/wode.wxss'] = setCssToHead(["body{background:#f6f6f6}\n.",[1],"box{margin-top:",[0,30],";padding:0 ",[0,25]," ",[0,30],"}\n.",[1],"box,.",[1],"tab{background:#fff}\n.",[1],"tab{display:-webkit-flex;display:flex}\n.",[1],"tab wx-text{border-bottom:",[0,6]," solid #ebebeb;-webkit-flex:1;flex:1;font-size:",[0,30],";padding:",[0,20]," 0;text-align:center}\n.",[1],"tab wx-text:nth-of-type(1){position:relative}\n.",[1],"tab wx-text:nth-of-type(1):after{background:#ccc;content:\x22\x22;height:",[0,50],";position:absolute;right:",[0,-.5],";top:",[0,20],";width:",[0,1],"}\n.",[1],"tab .",[1],"active{border-bottom:",[0,6]," solid #2ab08b;color:#2ab08b}\n.",[1],"table{margin-top:",[0,35],"}\n.",[1],"table .",[1],"table_box{display:-webkit-flex;display:flex;line-height:",[0,70],"}\n.",[1],"table .",[1],"table_box wx-text{text-align:center}\n.",[1],"table .",[1],"table_box wx-text:nth-of-type(1){-webkit-flex:1;flex:1}\n.",[1],"table .",[1],"table_box wx-text:nth-of-type(2){-webkit-flex:4;flex:4}\n.",[1],"table .",[1],"table_box wx-text:nth-of-type(3){-webkit-flex:2;flex:2}\n.",[1],"table .",[1],"thead{background:#2ab08b;color:#fff;font-size:",[0,26],"}\n.",[1],"table .",[1],"thead wx-text{border-bottom:",[0,1]," solid #fff;border-left:",[0,1]," solid #fff;border-top:",[0,1]," solid #94d7c5}\n.",[1],"table .",[1],"thead wx-text:nth-of-type(1){border-left:",[0,1]," solid #94d7c5}\n.",[1],"table .",[1],"thead wx-text:nth-last-of-type(1){border-right:",[0,1]," solid #94d7c5}\n.",[1],"table .",[1],"tbody{color:#666;font-size:",[0,26],"}\n.",[1],"table .",[1],"tbody wx-text{border-bottom:",[0,1]," solid #94d7c5;border-left:",[0,1]," solid #94d7c5}\n.",[1],"table .",[1],"tbody wx-text:nth-last-of-type(1){border-right:",[0,1]," solid #94d7c5}\n.",[1],"table .",[1],"tbody_hui{background:#f7f8fb}\n.",[1],"table .",[1],"thead wx-text wx-text{border:none!important}\n.",[1],"green{color:#2ab08b}\n.",[1],"zw{font-size:",[0,30],";margin:",[0,200]," 0;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./marvellous/pages/wode/wode.wxss:1:1339)",{path:"./marvellous/pages/wode/wode.wxss"});
}