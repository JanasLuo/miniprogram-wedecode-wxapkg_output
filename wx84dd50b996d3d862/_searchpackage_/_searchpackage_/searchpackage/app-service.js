var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['searchpackage/components/hot-card215/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/components/hot-card222/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/components/hot-card254/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/activity-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/ad-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/app-subtab-list/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/brand-series/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/car-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/pop-filter/index.json'] = {"component":true,"usingComponents":{"pop-up":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/s-before/index.json'] = {"component":true,"usingComponents":{"resources-banner":"/component/resources-banner/index","layout":"../s-layout/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/s-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/s-ing/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/s-layout/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/search-advertising/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/search/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/series-card/series-card.json'] = {"component":true,"usingComponents":{"footer-inquiry":"/component/footer-inquiry/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/components/spec-card/spec-card.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/filter-series/index.json'] = {"usingComponents":{"brand-series":"../components/brand-series/index","list-loading":"/component/common/list-loading/index","list-nodata":"/component/common/list-nodata/index","app-network":"/component/app-network-popup/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/filter/index.json'] = {"usingComponents":{"pop-filter":"../components/pop-filter/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/index.json'] = {"usingComponents":{"searchheader":"./components/search/index","s-before":"./components/s-before/index","s-ing":"./components/s-ing/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['searchpackage/search/result/index.json'] = {"usingComponents":{"searchheader":"../components/search/index","resources-banner":"/component/resources-banner/index","app-subtab-list":"../components/app-subtab-list/index","spec-card":"../components/spec-card/spec-card","series-card":"../components/series-card/series-card","car-card":"../components/car-card/index","s-card":"../components/s-card/index","list-nodata":"/component/common/list-nodata/index","list-loading":"/component/common/list-loading/index","brand-series":"../components/brand-series/index","app-network":"/component/app-network-popup/index","ad-card":"../components/ad-card/index","activity-list":"../components/activity-list/index","hot-card215":"/searchpackage/components/hot-card215/index","hot-card222":"/searchpackage/components/hot-card222/index","hot-card254":"/searchpackage/components/hot-card254/index","search-advertising":"../components/search-advertising/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx4();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("searchpackage/search/components/s-after/handle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleSeries=function(e,t){var i=e.result;if(!i)return[];var r=i.hitlist;if(!r)return[];return(r||[]).map((function(e){var i=e.id,r=e.name,n=(e.dealer_minOriginalPrice,e.pricebetween),a=e.seriesmaxprice,c=e.seriesminprice,s=e.imgurl,l=e.stra;return{query:t,isReport:!1,seriesId:i,seriesName:r,seriesPriceBetween:n,isState:!(!c&&!a),seriesPng:s,__pvInfo:l?JSON.parse(l):"",linkType:"zhaoCardSpecList"}}))},exports.hannelFillterSeries=c,exports.hannelFillterType=function(e,t){return e.filter((function(e){return e.type===t}))[0]||[]},exports.hannelFillterTypes=function(e){if(!e.length)return e;var t=[];(!(t=e.filter((function(e){return"brandid"===e.type}))[0])||t&&2===t.data.length)&&(t=e.filter((function(e){return"levelid"===e.type}))[0]);var i=["energy","struct","transmission","endurancemileage"],n=e.filter((function(e){return"seats"===e.type}));n&&n.length&&n[0].data&&n[0].data.length>2&&i.push("seats");var a=e.filter((function(e){return"displacement"===e.type}));a&&a.length&&a[0].data&&a[0].data.length>2&&i.push("displacement");return{fillterOne:e.filter((function(e){return-1!=["default","sale","price","-price"].indexOf(e.type)})).filter((function(e){return!e.data.length})),fillterTwo:r(r({},t),{},{width:t?(100/(t.data.length>3?t.data.length:3)).toFixed(2)+"%":0}),fillterThree:e.filter((function(e){return-1!=i.indexOf(e.type)})).filter((function(e){return null!==e.data&&e.data.length>1})).map((function(e){return"能源"===e.name&&(e.name="能源类型"),e}))}},exports.hannelHitList=function(e,t){var i=e.map((function(e){return e.jsonObject})),n=i.filter((function(e){return[144,224].includes(e.id)})),m=i.filter((function(e){return 199===e.id})),g=i.filter((function(e){return"select_business"===e.type})),h=i.filter((function(e){return["chejiahao","topic","article"].includes(e.type)}));if(g.length){var f=g[0].data,y=f.index_type,v=f.params,_=decodeURIComponent(v);return r(r({typeSearch:"brand",filterParams:{params:_,index_type:y}},(x=g[0].data,k=x.serieslist,b=x.seriescount,S=x.icon_filter,w=x.multi_filter,O=x.title,C=x.brand_id,{brandName:O,brandId:C||k[0].brandid,fillterData:s(S,w),brandSeries:{list:c(k),count:b,pageLoading:!0}})),{},{articleData:d(JSON.parse(JSON.stringify(h)))})}var x,k,b,S,w,O,C;if(n.length)return r(r({typeSearch:"series"},function(e){var t=e[0].data,i=t.brandid,r=t.seriesid,n=t.dealer_minOriginalPrice,c=t.seriesmaxprice,s=t.seriesminprice,d=t.fctname,m=t.levelname,g=t.state,h=t.seriesname,f=t.pnglogo,y=t.tags,v=t.Mileage,_=t.Officialfastchargetime,x=t.Officialslowchargetime,k=t.newengery,b=t.vr_appurl,S=t.speclist,w=t.secondminprice,O=t.second_car_info,C=[],j={};if(y&&y.length){var T=y.filter((function(e){return"specs"===e.type}));C=T.length?function(e){return e.map((function(e,t){e.key=t,e.total=e.num,e.value=e.title,e.list=o(e.list)})),e||[]}(T[0].list):[],j={tabs:C,list:C.length?C[0].list:[],current:C.length?C[0].key:0,total:C.length?C[0].total:0}}10===g&&S.length&&(C=o(S),j={tabs:[],list:C||[],current:0,total:0});O&&null!==O.carList&&O.carList.length&&40===g&&(N=O.carList,C=N.map((function(e){return{id:e.carid,seriesid:e.seriesid,specname:e.carname,isState:!1,specprice:e.minprice===e.maxprice?"暂无报价":"".concat(u(e.minprice),"-").concat(u(e.maxprice),"万"),linkType:"allSeriesUsedList",state_text:""}})),j={tabs:[],list:C||[],current:0,total:0});var N;b?"全景看车"===a[2].title?a[2].url="/package/pages/h5/index/index?url=".concat(encodeURIComponent(p(b)[0].split("?")[0]),"?pure=1&pagesrc=miniprogram"):a.splice(2,0,{title:"全景看车",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search//icon-360.png",url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(p(b)[0].split("?")[0]),"?pure=1&pagesrc=miniprogram")}):"全景看车"===a[2].title&&a.splice(2,1);return{currentType:1===k?"evcar":"newcar",seriesData:{brandid:i,seriesid:r,seriesname:h,fctname:d,dealer_minOriginalPrice:n?"".concat(u(n),"万起"):u(n),fctPrice:s===c?s?"".concat(u(s),"万"):"".concat(u(s)):"".concat(u(s),"-").concat(u(c),"万"),pnglogo:f,isState:[20,30].includes(g)||10===g&&0!==s,state:g,levelname:m,secondminprice:w?"".concat(u(w),"万起"):"".concat(u(w)),relevant:1===k?l(v,_,x)||[]:a},specData:j}}(JSON.parse(JSON.stringify(n)))),{},{articleData:d(JSON.parse(JSON.stringify(h)))});if(m.length)return r(r({typeSearch:"spec"},(j=m[0].data,T=j.brandid,N=j.seriesid,z=j.dealer_minOriginalPrice,I=j.seriesmaxprice,J=j.seriesminprice,P=j.factoryname,U=j.serieslevel,D=j.seriesstat,L=j.seriesname,E=j.white_picture,F=j.specitems,{currentType:"",seriesData:{brandid:T,seriesid:N,seriesname:L,fctname:P,dealer_minOriginalPrice:z?"".concat(u(z),"万起"):u(z),fctPrice:J===I?J?"".concat(u(J),"万"):"".concat(u(J)):"".concat(u(J),"-").concat(u(I),"万"),pnglogo:E,isState:[20,30].includes(D)||10===D&&0!==J,state:D,levelname:U},specData:{tabs:[],current:0,total:F.length,list:F.filter((function(e,t){return t<3})).map((function(e){var t="",i=[];e.displacement&&i.push("".concat(e.displacement,"升")),e.flowmodename&&i.push("".concat(e.flowmodename)),e.enginepower&&i.push("".concat(e.enginepower,"马力")),e.emissionstandards&&i.push("".concat(e.emissionstandards)),0==e.specstate&&(t="未售"),10==e.specstate&&(t="待售"),40==e.specstate&&(t="已停售");var r="",n="";return e.price?(n="".concat(u(e.price),"万起"),r="经销商价"):e.minprice===e.maxprice?(n=e.minprice?"".concat(u(e.minprice),"万"):u(e.minprice),r="厂商指导价"):e.minprice!==e.maxprice&&(n="".concat(u(e.minprice),"-").concat(u(e.maxprice),"万"),r="厂商指导价"),{id:e.specid,specname:e.specname,name_spec:i.join(" ")||"",state:e.specstate,isState:["20","30"].includes(e.specstate)||10==e.specstate&&e.minprice,specprice:n,specprice_text:r,linkType:"allSpecList",state_text:t}}))}})),{},{articleData:d(JSON.parse(JSON.stringify(h)))});var j,T,N,z,I,J,P,U,D,L,E,F;return{typeSearch:"",articleData:d(JSON.parse(JSON.stringify(h)))}},require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../../@babel/runtime/helpers/defineProperty"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),n=(e=require("../../../../utils/dayjs.js"))&&e.__esModule?e:{default:e};var a=[{title:"参数配置",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-config.png",url:"/view/series/config",clickEvent:"auto_search_seriesbox_para_click"},{title:"车型图片",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-spec-img.png",url:"/car-package/pages/pic/list/index",clickEvent:"auto_search_seriesbox_picture_click"},{title:"全景看车",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search//icon-360.png",url:"",clickEvent:"auto_search_seriesbox_360vr_click"},{title:"购车计算器",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-count.png",url:"/view/calculator/index",clickEvent:"auto_search_seriesbox_counter_click"}];function c(e){return e.map((function(e){var t=[];e.energy&&t.push({name:"能源类型",value:e.energy||"暂无"}),e.new_energy?(t.push({name:"充电时长",value:e.chargetime||"暂无"}),t.push({name:"续航",value:e.endurancemileage||"暂无"})):(t.push({name:"排量",value:e.displacement||"暂无"}),t.push({name:"马力",value:e.power||"暂无"}));var r="";1!==e.urltype&&3!==e.urltype||(r="询底价"),4!==e.urltype&&5!==e.urltype||(r="二手车"),3===e.urltype&&20===e.state&&(r="查看详情");var n="";0===e.state&&(n="未售"),10===e.state&&(n="待售"),40===e.state&&(n="已停售");var a="暂无报价";e.dealerprice?a="".concat(u(e.dealerprice),"万起"):e.fctminprice===e.fctmaxprice?a=e.fctminprice?"".concat(u(e.fctminprice),"万"):u(e.fctminprice):e.fctminprice!==e.fctmaxprice&&(a="".concat(u(e.fctminprice),"-").concat(u(e.fctmaxprice),"万")),2===e.urltype&&"暂无报价"!==a&&(r="预售咨询");var c=[20,30].includes(e.state)&&1===e.urltype&&"暂无报价"!==a||10===e.state&&"暂无报价"!==a&&2===e.urltype;return i({seriesid:e.id,seriesname:e.name,ranking:e.saledesc,dealerprice:a,levelid:e.levelid,levelname:e.levelname,isRankingJump:!!e.saledesc&&"-1"!=e.saledesc.search("NO."),levelrankid:e.levelrankid,state:e.state,isState:c,new_energy:e.new_energy,pnglogo:e.pnglogo,pricereduction:e.pricereduction?"直降".concat(u(e.pricereduction),"万"):0,labels:t,urltype:e.urltype,urltype_text:r,isGrey:20===e.state||1===e.urltype||4===e.urltype||2===e.urltype,linkType:4===e.urltype?"allBrandSeriesUsedList":"allBrandSeriesList",label_text:n},"levelid",e.levelid||0)}))||[]}function s(e,i){if(!i&&!e||!i.length&&!e.length)return[];var r=[],n=[];if(e&&e.length){var a=e.filter((function(e){return"brand"===e.type})),c=e.filter((function(e){return"level"===e.type}));a.length&&(n=a.map((function(e){var t=e.list.map((function(e){return{type:e.id,name:e.name,logo:e.logo,seriescount:e.seriescount,children:null,isChecked:!1}}));return t.push({type:"more",logo:"https://z.autoimg.cn/miniprogram_service/wxapp/search/filter_grey_right.png",name:"全部",seriescount:0,children:null,isChecked:!1}),{data:t,name:"品牌",type:"brandid"}}))[0]||[]),c.length&&(r=c.map((function(e){return{data:e.list.map((function(e){return{type:e.id,name:e.name,seriescount:e.seriescount,children:null,isChecked:!1}})),name:"级别",type:"levelid"}}))[0]||[]),i.unshift(r),i.unshift(n)}i.push({data:[{children:null,name:"10万以下",type:"1"},{children:null,name:"10-15万",type:"2"},{children:null,name:"15-20万",type:"3"},{children:null,name:"20-25万",type:"4"},{children:null,name:"25-30万",type:"5"},{children:null,name:"30-35万",type:"6"},{children:null,name:"35-40万",type:"7"},{children:null,name:"40万以上",type:"8"}],name:"价格排序",type:"price",isChecked:!1});return i.map((function(e){e.isChecked=!1})),[].concat([{data:[],name:"综合排序",type:"default",clickEvent:"auto_search_findcarbox_comsort_click",isChecked:!0},{data:[],name:"销量",type:"sale",clickEvent:"auto_search_findcarbox_sales_click",isChecked:!1},{data:[],name:"价格降序",type:"-price",clickEvent:"auto_search_findcarbox_price_click",isChecked:!1},{data:[],name:"价格升序",type:"price",clickEvent:"auto_search_findcarbox_price_click",isChecked:!1}],t(i))||[]}function l(e,t,i){var r=[];return e&&r.push({title:"续航:".concat(e,"km"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-endurance.png"}),t&&r.push({title:"快充:".concat(t,"h"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-quick-charge.png"}),i&&r.push({title:"慢充:".concat(i,"h"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-slow-charge.png"}),r}function p(e){var t=new Object;if(-1!=e.indexOf("?"))for(var i=e.substr(1).split("&"),r=0;r<i.length;r++)t[r]=unescape(i[r].split("=")[1]);return t}function o(e){return e.map((function(e){var t="";0===e.state&&(t="未售"),10===e.state&&(t="待售"),40===e.state&&(t="已停售");var i="",r="";return e.price?(r="经销商价",i="".concat(u(e.price),"万起")):e.minprice===e.maxprice?(r="厂商指导价",i=e.minprice?"".concat(u(e.minprice),"万"):u(e.minprice)):e.minprice!==e.maxprice&&(r="厂商指导价",i="".concat(u(e.minprice),"-").concat(u(e.maxprice),"万")),{id:e.id,seriesid:e.seriesid,specname:e.name,name_spec:e.name_spec,state:e.state,isState:[20,30].includes(e.state)||10===e.state&&0!==e.minprice,specprice:i,specprice_text:r,linkType:"allSeriesSpecList",state_text:t}}))}function u(e){return e?"".concat(Math.floor(e/100)/100):"暂无报价"}function d(e){return e.length?e.map((function(e){return function(e){var t=e.id,i=e.type,r=e.data,a=e.data,c=a.title,s=a.duration;r.originalType=i;try{var l=function(e){var t=[];e.graphic_img_list&&t.push(e.graphic_img_list);"topic"===e.originalType&&(t=e.graphic_img_list);"article"===e.originalType&&(e.FirstCoverImg&&t.push(e.FirstCoverImg),e.SecondCoverImg&&t.push(e.SecondCoverImg),e.ThirdCoverImg&&t.push(e.ThirdCoverImg));e.picUrls&&(e.picUrls.indexOf("http:")>-1||e.picUrls.indexOf("https:")>-1||(e.picUrls="https:".concat(e.picUrls)),t.push(e.picUrls));return t=t.filter((function(e){return""!==e})).slice(0,3)}(r);return{objid:t,isvideo:v(r),datatype:"article"===i?1:0,images:l,videoposter:l[0],titles:m(e.light.title),left_ext:y(r),right_ext:(0,n.default)(r.date).format("YYYY-MM-DD"),duration:s,jumpUrl:f(r),refine:h(r),clickEvent:"auto_mini_search_result_list_all_list_click",clickExt:{objectid:t,objid:t,biz_id:t,biz_type:g(r),title:c}}}catch(t){console.log("error",e)}}(e)})):[]}function m(e){return e=(e=(e=(e=e.replace(/<B>/gi,"<span>")).replace(/<\/B>/gi,"<span>")).split("<span>")).map((function(e,t){var i={text:e};return 1===t&&(i.style="color: #FC0A0A;font-size:32rpx;"),i}))}function g(e){e.id;var t=e.originalType,i=e.article_type,r=0;return"chejiahao"===t?r=3===i?14:2===i?13:7===i?206:12:"article"===t?r=1:"video"===t?r=3:"topic"===t&&(r=5),r}function h(e){return!("topic"!==e.originalType||!e.refine)&&(1===e.refine?"推荐":3===e.refine&&"精华")}function f(e){var t=e.id,i=e.originalType,r=e.article_type,n="";return"chejiahao"===i?n=3===r?"/detailpackage/pages/chejiahao-video/index?id=".concat(t,"&cjhtype=4"):2===r?"/detailpackage/pages/lighttext/lighttext?id=".concat(t,"&type=4"):7===r?"/detailpackage/pages/carshow/carshow?id=".concat(t,"&type=4"):"/detailpackage/pages/chejiahao-article/index?articleid=".concat(t,"&type=4"):"article"===i?n="/detailpackage/pages/original-article/index?articleid=".concat(t,"&type=1"):"video"===i?n="/detailpackage/pages/original-video/index?id=".concat(t,"&cjhtype=0"):"topic"===i&&(n="/detailpackage/pages/post-detail/index?id=".concat(t,"&type=0")),n}function y(e){var t=e.originalType,i=(e.article_type,e.replyCount),r=e.playCount,n=e.pageView,a=e.bbsName,c=e.author,s=e.class_name;r=r||0;var l="".concat(i,"回帖");i="".concat(i,"评论"),r="".concat(r,"播放"),n="".concat(n<1e4?n:(n/1e4).toFixed(2)+"万","浏览");var p=[];return"chejiahao"===t?(p.push(n),p.push(s||c||"")):"article"===t?(p.push(n),p.push(s||"")):"video"===t?(p.push(r),p.push(s||"")):"topic"===t&&(p.push(l),p.push(a||"")),p.filter((function(e){return e})).join(" / ")}function v(e){var t=e.originalType,i=e.article_type;return"chejiahao"===t&&3===i||"video"===t}
},{isPage:false,isComponent:false,currentFile:'searchpackage/search/components/s-after/handle.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("searchpackage/search/helper/handle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleSeries=function(e,t){var i=e.result;if(!i)return[];var r=i.hitlist;if(!r)return[];return(r||[]).map((function(e){var i=e.id,r=e.name,n=(e.dealer_minOriginalPrice,e.pricebetween),a=e.seriesmaxprice,c=e.seriesminprice,s=e.imgurl,l=e.stra;return{query:t,isReport:!1,seriesId:i,seriesName:r,seriesPriceBetween:n,isState:!(!c&&!a),seriesPng:s,__pvInfo:l?JSON.parse(l):"",linkType:"zhaoCardSpecList"}}))},exports.hannelFillterSeries=l,exports.hannelFillterType=function(e,t){return e.filter((function(e){return e.type===t}))[0]||[]},exports.hannelFillterTypes=function(e){if(!e.length)return e;var t=[];(!(t=e.filter((function(e){return"brandid"===e.type}))[0])||t&&2===t.data.length)&&(t=e.filter((function(e){return"levelid"===e.type}))[0]);var r=["energy","struct","transmission","endurancemileage"],n=e.filter((function(e){return"seats"===e.type}));n&&n.length&&n[0].data&&n[0].data.length>2&&r.push("seats");var a=e.filter((function(e){return"displacement"===e.type}));a&&a.length&&a[0].data&&a[0].data.length>2&&r.push("displacement");return{fillterOne:e.filter((function(e){return-1!=["default","sale","price","-price"].indexOf(e.type)})).filter((function(e){return!e.data.length})),fillterTwo:i(i({},t),{},{width:t?(100/(t.data.length>3?t.data.length:3)).toFixed(2)+"%":0}),fillterThree:e.filter((function(e){return-1!=r.indexOf(e.type)})).filter((function(e){return null!==e.data&&e.data.length>1})).map((function(e){return"能源"===e.name&&(e.name="能源类型"),e}))}},exports.hannelHitList=function(e,t){var r=e.map((function(e){return e.jsonObject})),n=r.filter((function(e){return[144,224].includes(e.id)})),a=r.filter((function(e){return 199===e.id})),c=r.filter((function(e){return"select_business"===e.type})),h=r.filter((function(e){return["chejiahao","topic","article","video"].includes(e.type)}));if(c.length){var f=c[0].data,y=f.index_type,v=f.params,_=decodeURIComponent(v);return i(i({typeSearch:"brand",filterParams:{params:_,index_type:y}},(x=c[0].data,k=x.serieslist,b=x.seriescount,S=x.icon_filter,w=x.multi_filter,O=x.title,C=x.brand_id,{brandName:O,brandId:C||k[0].brandid,fillterData:p(S,w),brandSeries:{list:l(k),count:b,pageLoading:!0}})),{},{articleData:g(JSON.parse(JSON.stringify(h)))})}var x,k,b,S,w,O,C;if(n.length)return i(i({typeSearch:"series"},function(e){var t=e[0].data,i=t.brandid,r=t.seriesid,n=t.dealer_minOriginalPrice,a=t.seriesmaxprice,c=t.seriesminprice,l=t.fctname,p=t.levelname,g=t.state,h=t.seriesname,f=t.pnglogo,y=t.tags,v=t.Mileage,_=t.Officialfastchargetime,x=t.Officialslowchargetime,k=t.newengery,b=t.vr_appurl,S=t.speclist,w=t.secondminprice,O=t.second_car_info,C=[],T={};if(y&&y.length){var j=y.filter((function(e){return"specs"===e.type}));C=j.length?function(e){return e.map((function(e,t){e.key=t,e.total=e.num,e.value=e.title,e.list=d(e.list)})),e||[]}(j[0].list):[],T={tabs:C,list:C.length?C[0].list:[],current:C.length?C[0].key:0,total:C.length?C[0].total:0}}10===g&&S.length&&(C=d(S),T={tabs:[],list:C||[],current:0,total:0});O&&null!==O.carList&&O.carList.length&&40===g&&(U=O.carList,C=U.map((function(e){return{id:e.carid,seriesid:e.seriesid,specname:e.carname,isState:!1,specprice:e.minprice===e.maxprice?"暂无报价":"".concat(m(e.minprice),"-").concat(m(e.maxprice),"万"),linkType:"allSeriesUsedList",state_text:""}})),T={tabs:[],list:C||[],current:0,total:0});var U;b?"全景看车"===s[2].title?s[2].url="/package/pages/h5/index/index?url=".concat(encodeURIComponent(u(b)[0].split("?")[0]),"?pure=1&pagesrc=miniprogram"):s.splice(2,0,{title:"全景看车",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search//icon-360.png",url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(u(b)[0].split("?")[0]),"?pure=1&pagesrc=miniprogram")}):"全景看车"===s[2].title&&s.splice(2,1);return{currentType:1===k?"evcar":"newcar",seriesData:{brandid:i,seriesid:r,seriesname:h,fctname:l,dealer_minOriginalPrice:n?"".concat(m(n),"万起"):m(n),fctPrice:c===a?c?"".concat(m(c),"万"):"".concat(m(c)):"".concat(m(c),"-").concat(m(a),"万"),pnglogo:f,isState:[20,30].includes(g)||10===g&&0!==c,state:g,levelname:p,secondminprice:w?"".concat(m(w),"万起"):"".concat(m(w)),relevant:1===k?o(v,_,x)||[]:s},specData:T}}(JSON.parse(JSON.stringify(n)))),{},{articleData:g(JSON.parse(JSON.stringify(h)))});if(a.length)return i(i({typeSearch:"spec"},(T=a[0].data,j=T.brandid,U=T.seriesid,I=T.dealer_minOriginalPrice,N=T.seriesmaxprice,z=T.seriesminprice,D=T.factoryname,J=T.serieslevel,P=T.seriesstat,L=T.seriesname,E=T.white_picture,q=T.specitems,{currentType:"",seriesData:{brandid:j,seriesid:U,seriesname:L,fctname:D,dealer_minOriginalPrice:I?"".concat(m(I),"万起"):m(I),fctPrice:z===N?z?"".concat(m(z),"万"):"".concat(m(z)):"".concat(m(z),"-").concat(m(N),"万"),pnglogo:E,isState:[20,30].includes(P)||10===P&&0!==z,state:P,levelname:J},specData:{tabs:[],current:0,total:q.length,list:q.filter((function(e,t){return t<3})).map((function(e){var t="",i=[];e.displacement&&i.push("".concat(e.displacement,"升")),e.flowmodename&&i.push("".concat(e.flowmodename)),e.enginepower&&i.push("".concat(e.enginepower,"马力")),e.emissionstandards&&i.push("".concat(e.emissionstandards)),0==e.specstate&&(t="未售"),10==e.specstate&&(t="待售"),40==e.specstate&&(t="已停售");var r="",n="";return e.price?(n="".concat(m(e.price),"万起"),r="经销商价"):e.minprice===e.maxprice?(n=e.minprice?"".concat(m(e.minprice),"万"):m(e.minprice),r="厂商指导价"):e.minprice!==e.maxprice&&(n="".concat(m(e.minprice),"-").concat(m(e.maxprice),"万"),r="厂商指导价"),{id:e.specid,specname:e.specname,name_spec:i.join(" ")||"",state:e.specstate,isState:["20","30"].includes(e.specstate)||10==e.specstate&&e.minprice,specprice:n,specprice_text:r,linkType:"allSpecList",state_text:t}}))}})),{},{articleData:g(JSON.parse(JSON.stringify(h)))});var T,j,U,I,N,z,D,J,P,L,E,q;return{typeSearch:"",articleData:g(JSON.parse(JSON.stringify(h)))}},require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectSpread2"),r=c(require("../../../utils/dayjs.js")),n=c(require("../../../utils/util")),a=require("../../../utils/ImageCommon");function c(e){return e&&e.__esModule?e:{default:e}}var s=[{title:"参数配置",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-config.png",url:"/view/series/config",clickEvent:"auto_search_seriesbox_para_click"},{title:"车型图片",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-spec-img.png",url:"/car-package/pages/pic/list/index",clickEvent:"auto_search_seriesbox_picture_click"},{title:"全景看车",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search//icon-360.png",url:"",clickEvent:"auto_search_seriesbox_360vr_click"},{title:"购车计算器",image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-count.png",url:"/view/calculator/index",clickEvent:"auto_search_seriesbox_counter_click"}];function l(e){return e.map((function(e){var i=[];e.energy&&i.push({name:"能源类型",value:e.energy||"暂无"}),e.new_energy?(i.push({name:"充电时长",value:e.chargetime||"暂无"}),i.push({name:"续航",value:e.endurancemileage||"暂无"})):(i.push({name:"排量",value:e.displacement||"暂无"}),i.push({name:"马力",value:e.power||"暂无"}));var r="";1!==e.urltype&&3!==e.urltype||(r="询底价"),4!==e.urltype&&5!==e.urltype||(r="二手车"),3===e.urltype&&20===e.state&&(r="查看详情");var n="";0===e.state&&(n="未售"),10===e.state&&(n="待售"),40===e.state&&(n="已停售");var a="暂无报价";e.dealerprice?a="".concat(m(e.dealerprice),"万起"):e.fctminprice===e.fctmaxprice?a=e.fctminprice?"".concat(m(e.fctminprice),"万"):m(e.fctminprice):e.fctminprice!==e.fctmaxprice&&(a="".concat(m(e.fctminprice),"-").concat(m(e.fctmaxprice),"万")),2===e.urltype&&"暂无报价"!==a&&(r="预售咨询");var c=[20,30].includes(e.state)&&1===e.urltype&&"暂无报价"!==a||10===e.state&&"暂无报价"!==a&&2===e.urltype;return t({seriesid:e.id,seriesname:e.name,ranking:e.saledesc,dealerprice:a,levelid:e.levelid,levelname:e.levelname,isRankingJump:!!e.saledesc&&"-1"!=e.saledesc.search("NO."),levelrankid:e.levelrankid,state:e.state,isState:c,new_energy:e.new_energy,pnglogo:e.pnglogo,pricereduction:e.pricereduction?"直降".concat(m(e.pricereduction),"万"):0,labels:i,urltype:e.urltype,urltype_text:r,isGrey:20===e.state||1===e.urltype||4===e.urltype||2===e.urltype,linkType:4===e.urltype?"allBrandSeriesUsedList":"allBrandSeriesList",label_text:n},"levelid",e.levelid||0)}))||[]}function p(t,i){if(!i&&!t||!i.length&&!t.length)return[];var r=[],n=[];if(t&&t.length){var a=t.filter((function(e){return"brand"===e.type})),c=t.filter((function(e){return"level"===e.type}));a.length&&(n=a.map((function(e){var t=e.list.map((function(e){return{type:e.id,name:e.name,logo:e.logo,seriescount:e.seriescount,children:null,isChecked:!1}}));return t.push({type:"more",logo:"https://z.autoimg.cn/miniprogram_service/wxapp/search/filter_grey_right.png",name:"全部",seriescount:0,children:null,isChecked:!1}),{data:t,name:"品牌",type:"brandid"}}))[0]||[]),c.length&&(r=c.map((function(e){return{data:e.list.map((function(e){return{type:e.id,name:e.name,seriescount:e.seriescount,children:null,isChecked:!1}})),name:"级别",type:"levelid"}}))[0]||[]),i.unshift(r),i.unshift(n)}i.push({data:[{children:null,name:"10万以下",type:"1"},{children:null,name:"10-15万",type:"2"},{children:null,name:"15-20万",type:"3"},{children:null,name:"20-25万",type:"4"},{children:null,name:"25-30万",type:"5"},{children:null,name:"30-35万",type:"6"},{children:null,name:"35-40万",type:"7"},{children:null,name:"40万以上",type:"8"}],name:"价格排序",type:"price",isChecked:!1});return i.map((function(e){e.isChecked=!1})),[].concat([{data:[],name:"综合排序",type:"default",clickEvent:"auto_search_findcarbox_comsort_click",isChecked:!0},{data:[],name:"销量",type:"sale",clickEvent:"auto_search_findcarbox_sales_click",isChecked:!1},{data:[],name:"价格降序",type:"-price",clickEvent:"auto_search_findcarbox_price_click",isChecked:!1},{data:[],name:"价格升序",type:"price",clickEvent:"auto_search_findcarbox_price_click",isChecked:!1}],e(i))||[]}function o(e,t,i){var r=[];return e&&r.push({title:"续航:".concat(e,"km"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-endurance.png"}),t&&r.push({title:"快充:".concat(t,"h"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-quick-charge.png"}),i&&r.push({title:"慢充:".concat(i,"h"),image:"https://z.autoimg.cn/miniprogram_service/wxapp/search/icon-slow-charge.png"}),r}function u(e){var t=new Object;if(-1!=e.indexOf("?"))for(var i=e.substr(1).split("&"),r=0;r<i.length;r++)t[r]=unescape(i[r].split("=")[1]);return t}function d(e){return e.map((function(e){var t="";0===e.state&&(t="未售"),10===e.state&&(t="待售"),40===e.state&&(t="已停售");var i="",r="";return e.price?(r="经销商价",i="".concat(m(e.price),"万起")):e.minprice===e.maxprice?(r="厂商指导价",i=e.minprice?"".concat(m(e.minprice),"万"):m(e.minprice)):e.minprice!==e.maxprice&&(r="厂商指导价",i="".concat(m(e.minprice),"-").concat(m(e.maxprice),"万")),{id:e.id,seriesid:e.seriesid,specname:e.name,name_spec:e.name_spec,state:e.state,isState:[20,30].includes(e.state)||10===e.state&&0!==e.minprice,specprice:i,specprice_text:r,linkType:"allSeriesSpecList",state_text:t}}))}function m(e){return e?"".concat(Math.floor(e/100)/100):"暂无报价"}function g(e){return e.length?e.map((function(e){return function(e){var t=e.id,i=e.type,c=e.data,s=e.data,l=s.title,p=s.duration,o=s.playTime;c.originalType=i;try{var u="",d=function(e){var t=[];e.graphic_img_list&&t.push(e.graphic_img_list);"topic"===e.originalType&&(t=e.graphic_img_list);"article"===e.originalType&&(e.FirstCoverImg&&t.push(e.FirstCoverImg),e.SecondCoverImg&&t.push(e.SecondCoverImg),e.ThirdCoverImg&&t.push(e.ThirdCoverImg));e.picUrls&&(e.picUrls.indexOf("http:")>-1||e.picUrls.indexOf("https:")>-1||(e.picUrls="https:".concat(e.picUrls)),t.push(e.picUrls));e.picUrls2&&(e.picUrls2.indexOf("http:")>-1||e.picUrls2.indexOf("https:")>-1||(e.picUrls2="https:".concat(e.picUrls2)),t.push(e.picUrls2));!t.length&&e.picUrls3&&t.push(e.picUrls3);return t=t.filter((function(e){return"string"==typeof e&&""!==e})).slice(0,3)}(c),m=function(e){var t=e.originalType,i=e.article_type;if("chejiahao"===t&&3===i)return!0;if("video"===t)return!0;return!1}(c);try{m&&d.length&&(u=a.ImageCommon.ConvartImage(d[0],"686x386_c43_"))}catch(e){console.error(e)}return{objid:t,isvideo:m,datatype:"article"===i?1:0,images:d,videoposter:u,titles:h(e.light.title),left_ext:_(c),right_ext:(0,r.default)(c.date).format("YYYY-MM-DD"),duration:n.default.secondToDate(p||o),jumpUrl:v(c),refine:y(c),clickEvent:"auto_mini_search_result_list_all_list_click",clickExt:{objectid:t,objid:t,biz_id:t,biz_type:f(c),title:l}}}catch(t){console.log("error",e)}}(e)})):[]}function h(e){return e=(e=(e=e.replace(/<\/B>/gi,"<B>")).split("<B>")).map((function(e,t){var i={text:e};return t%2&&(i.style="color: #FC0A0A;font-size:32rpx;"),i}))}function f(e){e.id;var t=e.originalType,i=e.article_type,r=0;return"chejiahao"===t?r=3===i?14:2===i?13:7===i?206:12:"article"===t?r=1:"video"===t?r=3:"topic"===t&&(r=5),r}function y(e){return!("topic"!==e.originalType||!e.refine)&&(1===e.refine?"推荐":3===e.refine&&"精华")}function v(e){var t=e.id,i=e.originalType,r=e.article_type,n=e.biz_type,a="";return"chejiahao"===i?a=3===r?"/detailpackage/pages/chejiahao-video/index?id=".concat(t,"&cjhtype=4"):2===r?"/detailpackage/pages/lighttext/lighttext?id=".concat(t,"&type=4"):7===r?"/detailpackage/pages/carshow/carshow?id=".concat(t,"&type=4"):"/detailpackage/pages/chejiahao-article/index?articleid=".concat(t,"&type=4"):"article"===i?a="/detailpackage/pages/original-article/index?articleid=".concat(t,"&type=1"):"video"===i?a=3===n?"/detailpackage/pages/original-video/index?id=".concat(t,"&cjhtype=0"):"/detailpackage/pages/post-detail/index?id=".concat(t,"&type=0"):"topic"===i&&(a="/detailpackage/pages/post-detail/index?id=".concat(t,"&type=0")),a}function _(e){var t=e.originalType,i=(e.article_type,e.replyCount),r=e.playCount,n=e.pageView,a=e.bbsName,c=e.author,s=e.class_name;r=r||0;var l="".concat(i,"回帖");i="".concat(i,"评论"),r="".concat(r,"播放"),n="".concat(n<1e4?n:(n/1e4).toFixed(2)+"万","浏览");var p=[];return"chejiahao"===t?(p.push(n),p.push(s||c||"")):"article"===t?(p.push(n),p.push(s||"")):"video"===t?(p.push(r),p.push(s||"")):"topic"===t&&(p.push(l),p.push(a||"")),p.filter((function(e){return e})).join(" / ")}
},{isPage:false,isComponent:false,currentFile:'searchpackage/search/helper/handle.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("searchpackage/search/helper/hannelParam.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addSearchRecord=function(e){if(!e)return;var t=u.default.getUser()||{};if(t.userid)try{i.default.addSearchHistory({data:{userId:t.userid,query:e}})}catch(e){}l.default.get("cachekey.SearchHistory").then((function(r){var t=r.filter((function(r){return r.value!==e}));t.unshift(p(e)),t.map((function(e,r){e.isShow=r<10})),t=t.filter((function(e,r){return r<20})),l.default.put("cachekey.SearchHistory",t,-1)})).catch((function(t){console.log("缓存记录",t),l.default.put("cachekey.SearchHistory",[r({isShow:!0},p(e))],-1)}))},exports.buryingPointEventClick=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",t="";t="-1"!=e.indexOf("auto_search_")?e:"auto_search_".concat(e,"_click");getApp().AH_STAT.Event.stat("evt","click",t,r)},exports.eventClick=void 0,exports.getBrandCondition=function(e,r,t){return h.apply(this,arguments)},exports.hannelParamsObject=function(e){return e.map((function(e){return e.data})).reduce((function(e,r){var t=Object.keys(r),n=Object.values(r).join(",");return e[t]=n,e}),{})},exports.hannelSelectParams=function(e,r){var t=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[],a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:0,o=arguments.length>5&&void 0!==arguments[5]?arguments[5]:[],u=arguments.length>6&&void 0!==arguments[6]&&arguments[6],l=o;d.length&&!u||(d=l);if(d.length){var s=d.filter((function(r){return r.type===e}));if(s.length)d.map((function(o){if(o.type===e)if(t){var u=[],l=f(u=i[a].data.filter((function(e){return e.isCheckbox||e.isChecked}))).filter((function(e){return e})),s=u.map((function(e){return e.type})),d=[];u.map((function(e){e.children&&e.children.length&&e.children.length!==e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length&&(s=s.filter((function(r){if(e.type!==r)return r})))})),d=[].concat(n(s),n(l)),o.selectPrams=u,o.data=c({},e,o.selectPrams.length?d.join(","):""),o.isCheckbox=t}else o.selectPrams=r,o.data=c({},e,r.type),o.isCheckbox=t}));else{var h=[],p=[];if(i.length){var b=f(h=i[a].data.filter((function(e){return e.isCheckbox||e.isChecked}))),m=b.filter((function(e){return e})),g=h.map((function(e){return e.type}));h.map((function(e){e.children&&e.children.length&&e.children.length!==e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length&&(g=g.filter((function(r){if(e.type!==r)return r})))})),p=[].concat(n(g),n(m))}else p=r.type;d.push({type:e,selectPrams:t?[r]:r,data:c({},e,p),isCheckbox:t})}}else{var v=[],_=[];if(i.length){var x=f(v=i[a].data.filter((function(e){return e.isCheckbox||e.isChecked}))),y=x.filter((function(e){return e})),k=v.map((function(e){return e.type}));v.map((function(e){e.children&&e.children.length&&e.children.length!==e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length&&(k=k.filter((function(r){if(e.type!==r)return r})))})),_=[].concat(n(k),n(y))}else _=r.type;d.push({type:e,selectPrams:r,data:c({},e,_),isCheckbox:t})}var C=d.filter((function(e){return e.selectPrams.type||e.selectPrams.length>0}));return C};var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Objectvalues");var n=require("../../../@babel/runtime/helpers/toConsumableArray"),c=require("../../../@babel/runtime/helpers/defineProperty"),i=s(require("../../../requests/request.js")),a=require("../components/s-after/handle"),o=s(require("../../../service/location")),u=s(require("../../../service/user.js")),l=s(require("../../../utils/cache/cacheutil.js"));function s(e){return e&&e.__esModule?e:{default:e}}var d=[];function h(){return(h=t(e().mark((function t(n,c,u){var l,s,d,h,f,p,b,m,g=arguments;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return l=g.length>3&&void 0!==g[3]?g[3]:0,s=g.length>4&&void 0!==g[4]?g[4]:5,e.next=4,o.default.getArea();case 4:return d=e.sent,h=r(r({q:n,offset:l,size:s,ignores:"content",cityid:d.cityid,pf:"rn",tm:"app",modify:"0",app_ver:"11.35.5",app_platform:"ios",rn_version:"2.6.50",uid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc2",uuid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc",deviceid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc",sort:u.sort||"default"},u),c),e.prev=6,e.next=9,i.default.getSearchBrandCondition({data:h});case 9:if(!(f=e.sent).returncode&&0!==f.result.seriescount){e.next=12;break}throw f;case 12:return p=f.result,b=p.serieslist,m=p.seriescount,e.abrupt("return",{brandSeries:{list:b&&b.length?(0,a.hannelFillterSeries)(b):[],count:m,pageLoading:!0,pageEnd:!1}});case 16:return e.prev=16,e.t0=e.catch(6),console.error("品牌筛选-error",e.t0),e.abrupt("return",{brandSeries:{list:[],count:0,pageLoading:!0,pageEnd:!1}});case 20:case"end":return e.stop()}}),t,null,[[6,16]])})))).apply(this,arguments)}function f(e){var r=[];return e.map((function(e){e.children&&e.children.length&&(e.children.length,r=e.children.map((function(e){if(e.isCheckbox&&e.isChecked)return e.type})))})),r}exports.eventClick={series:{jumpSeries:"seriesbox_carpage",jumpSpec:"seriesbox_modelpage",more:"seriesbox_allcars"},spec:{jumpSeries:"modelbox_carlpage",jumpSpec:"modelbox_modelpage",more:"modelbox_allcars"},brand:{jumpSeries:"findcarbox_carpage",jumpSpec:"findcarbox_modelpage",more:"auto_search_findcarbox_allmore_click",type:"auto_search_findcarbox_type_click",brand:"auto_search_findcarbox_brand_click",level:"auto_search_findcarbox_genre_click",moreFilter:"auto_search_findcarbox_more_click",filter:"auto_search_findcarbox_scree_click"}};function p(e){var r=e,t=e;return t&&t.length>6&&(t=t.substr(0,6)+"..."),{name:t,value:r}}
},{isPage:false,isComponent:false,currentFile:'searchpackage/search/helper/hannelParam.js'});$gwx4_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
function gz$gwx4_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hotCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_0=true;
var x=['./searchpackage/components/hot-card215/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/components/hot-card215/index.wxml'] = [$gwx4_XC_0, './searchpackage/components/hot-card215/index.wxml'];else __wxAppCode__['searchpackage/components/hot-card215/index.wxml'] = $gwx4_XC_0( './searchpackage/components/hot-card215/index.wxml' );
	;__wxRoute = "searchpackage/components/hot-card215/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/components/hot-card215/index.js";define("searchpackage/components/hot-card215/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=(t=require("../../../utils/debounce"))&&t.__esModule?t:{default:t};Component({properties:{itemdata:{type:Object,value:[]}},data:{hotCard:null},lifetimes:{attached:function(){var t=this.data,e=t.itemdata,a=t.hotCard;if(e&&e.jsonObject.data.list.length&&((a=e.jsonObject.data.list[0]).titles=a.title.replace(/<\/B>/gi,"<B>").split("<B>").map((function(t,e){var a={text:t};return e%2&&(a.style="color: #FC0A0A;font-size:32rpx;"),a}))),a.m_url){var o=!1;a.m_url.indexOf("dealer")>-1&&(o=!0);["https://mf.autohome.com.cn/v3/4194","https://mf.autohome.com.cn/v3/4213","https://mf.autohome.com.cn/v3/4215","https://mf.autohome.com.cn/v3/4217","https://mf.autohome.com.cn/v3/4219"].includes(a.m_url.split("?")[0])&&(o=!0,a.m_url.split("#")[1]&&(a.m_url=a.m_url.split("#")[0])),o&&(this.setData({hotCard:a}),getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_hot_show"))}}},methods:{jumpHotCard:(0,e.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_cilck");var e=t.currentTarget.dataset.url;wx.navigateTo({url:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(e))})}))}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/components/hot-card215/index.js'});require("searchpackage/components/hot-card215/index.js");$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'immerse_head']])
Z([3,'toPageContent'])
Z([3,'hotcard__head'])
Z([[6],[[6],[[7],[3,'item']],[3,'hotpoint']],[3,'biz_id']])
Z([[6],[[6],[[7],[3,'item']],[3,'hotpoint']],[3,'biz_type']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([a,[3,'hotcard__head__coverbox '],[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'hotpoint']],[3,'isVideo']],[1,'hotcard__head__coverbox--video'],[1,'']]])
Z([[6],[[6],[[7],[3,'item']],[3,'hotpoint']],[3,'isVideo']])
Z([[6],[[6],[[7],[3,'item']],[3,'hotpoint']],[3,'coverFormat']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'immerse_series']])
Z([3,'toPageSeries'])
Z([a,[3,'hotcard__series '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'newengery']],[1,'newengery'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'seriesId']])
Z([[6],[[7],[3,'item']],[3,'newTag']])
Z([[6],[[7],[3,'item']],[3,'pngLogo']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'immerse_article']])
Z([3,'hotcard__article'])
Z([3,'ele'])
Z([[6],[[7],[3,'item']],[3,'itemlist']])
Z([3,'biz_id'])
Z([[2,'<'],[[7],[3,'index']],[[7],[3,'articleMaxNumber']]])
Z(z[3])
Z([3,'hotcard__article__item'])
Z([[6],[[7],[3,'ele']],[3,'biz_id']])
Z([[6],[[7],[3,'ele']],[3,'biz_type']])
Z(z[7])
Z([[6],[[7],[3,'ele']],[3,'coverFormat']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'itemlist']],[3,'length']],[[7],[3,'articleMaxNumber']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./searchpackage/components/hot-card222/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var oD=_v()
_(r,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,2,hG,cF,gg)){oJ.wxVkey=1
var tM=_mz(z,'view',['bindtap',3,'class',1,'data-bizid',2,'data-biztype',3,'data-type',4],[],hG,cF,gg)
var eN=_n('view')
_rz(z,eN,'class',8,hG,cF,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,9,hG,cF,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,10,hG,cF,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(tM,eN)
_(oJ,tM)
}
var lK=_v()
_(oH,lK)
if(_oz(z,11,hG,cF,gg)){lK.wxVkey=1
var xQ=_mz(z,'view',['bindtap',12,'class',1,'data-seriesid',2],[],hG,cF,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,15,hG,cF,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,16,hG,cF,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(lK,xQ)
}
var aL=_v()
_(oH,aL)
if(_oz(z,17,hG,cF,gg)){aL.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',18,hG,cF,gg)
var oV=_v()
_(cT,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,22,lY,oX,gg)){e2.wxVkey=1
var b3=_mz(z,'view',['bindtap',23,'class',1,'data-bizid',2,'data-biztype',3,'data-type',4],[],lY,oX,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,28,lY,oX,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,20,cW,hG,cF,gg,oV,'ele','index','biz_id')
var hU=_v()
_(cT,hU)
if(_oz(z,29,hG,cF,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(aL,cT)
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,0,fE,e,s,gg,oD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/components/hot-card222/index.wxml'] = [$gwx4_XC_1, './searchpackage/components/hot-card222/index.wxml'];else __wxAppCode__['searchpackage/components/hot-card222/index.wxml'] = $gwx4_XC_1( './searchpackage/components/hot-card222/index.wxml' );
	;__wxRoute = "searchpackage/components/hot-card222/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/components/hot-card222/index.js";define("searchpackage/components/hot-card222/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t,e=require("../../../utils/ImageCommon"),a=(t=require("../../../utils/debounce"))&&t.__esModule?t:{default:t};var o=function(t){return t=(t=(t=t.replace(/<\/B>/gi,"<B>")).split("<B>")).map((function(t,e){var a={text:t};return e%2&&(a.style="color: #FC0A0A;font-size:32rpx;"),a}))};Component({properties:{itemdata:{type:Object,value:[]}},data:{list:[],articleMaxNumber:3},lifetimes:{attached:function(){var t=this.data.itemdata;if(t.jsonObject&&t.jsonObject.data&&t.jsonObject.data.length>0){var a=t.jsonObject.data.map((function(t){var a,i;return"immerse_head"===t.type&&(getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_hot_card_show"),t.hotpoint.isVideo=[3,14].includes(t.hotpoint.biz_type),t.hotpoint.isVideo?t.hotpoint.img_url=e.ImageCommon.ConvartImage(t.hotpoint.img_url,"686x386_c43_"):t.hotpoint.img_url=e.ImageCommon.ConvartImage(t.hotpoint.img_url,"686x514_c42_"),t.hotpoint.titles=o(t.hotpoint.title),t.hotpoint.viewFormat=t.hotpoint.view<1e4?t.hotpoint.view:"".concat((t.hotpoint.view/1e4).toFixed(1),"w"),t.hotpoint.coverFormat=t.hotpoint.isVideo?"".concat(t.hotpoint.viewFormat,"播放"):"".concat(t.hotpoint.viewFormat,"浏览")),"immerse_series"===t.type&&(getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_hot_card_series_show"),t.price=(a=t.minprice,i=t.maxPrice,a===i?a?"".concat((a/1e4).toFixed(2),"万"):"":a&&i?"".concat((a/1e4).toFixed(2),"-").concat((i/1e4).toFixed(2),"万"):""),t.pngLogo="".concat(e.ImageCommon.ConvartImage(t.pngLogo,"192x136_"),".png")),"immerse_article"===t.type&&(getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_hot_card_content_show"),t.itemlist=t.itemlist.map((function(t){return t.titles=o(t.title),t.img_url=e.ImageCommon.ConvartImage(t.img_url,"226x170_c42_"),t.viewFormat=t.view<1e4?t.view:"".concat((t.view/1e4).toFixed(1),"w"),t.coverFormat=[3,14].includes(t.biz_type)?"".concat(t.viewFormat,"播放"):"".concat(t.viewFormat,"浏览"),t.headportraits=function(t,e){for(var a=[];a.length<3;){var o=Math.floor(Math.random()*(e-t+1)+t);a.includes(o)||a.push(o)}return a}(1,40).map((function(t){return"https://z.autoimg.cn/sou/souRNImage/souRN/headportrait/".concat(t,".png")})),t})).filter((function(t,e){return e<6}))),t}));this.setData({list:a})}}},methods:{toPageContent:(0,a.default)((function(t){var e=t.currentTarget.dataset,a=e.type,o=e.bizid,i=e.biztype;"immerse_head"===a&&getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_card_click"),"immerse_article"===a&&getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_card_content_click");var r="";switch(1*i){case 1:r="/detailpackage/pages/original-article/index?objectid=".concat(o);break;case 3:r="/detailpackage/pages/original-video/index?objectid=".concat(o);break;case 12:r="/detailpackage/pages/chejiahao-article/index?objectid=".concat(o);break;case 13:r="/detailpackage/pages/lighttext/lighttext?objectid=".concat(o);break;case 14:r="/detailpackage/pages/chejiahao-video/index?objectid=".concat(o)}r&&wx.navigateTo({url:r})})),toPageSeries:(0,a.default)((function(t){var e=t.currentTarget.dataset.seriesid;getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_card_series_click"),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(e)})})),showMoreClick:(0,a.default)((function(t){getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_hot_more_click"),this.setData({articleMaxNumber:6})}))}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/components/hot-card222/index.js'});require("searchpackage/components/hot-card222/index.js");$gwx4_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_2 || [];
function gz$gwx4_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_2=true;
var x=['./searchpackage/components/hot-card254/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/components/hot-card254/index.wxml'] = [$gwx4_XC_2, './searchpackage/components/hot-card254/index.wxml'];else __wxAppCode__['searchpackage/components/hot-card254/index.wxml'] = $gwx4_XC_2( './searchpackage/components/hot-card254/index.wxml' );
	;__wxRoute = "searchpackage/components/hot-card254/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/components/hot-card254/index.js";define("searchpackage/components/hot-card254/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce"))&&t.__esModule?t:{default:t};Component({properties:{itemdata:{type:Object,value:[]}},data:{},lifetimes:{attached:function(){getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_rail_hot_show")}},methods:{toPageSearch:(0,e.default)((function(t){var e=this.data.itemdata;getApp().AH_STAT.Event.stat("evt","click","auto_sou_result_rail_hot_click"),wx.navigateTo({url:"/searchpackage/search/result/index?keyWord=".concat(encodeURIComponent(e.jsonObject.data.event_name))})}))}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/components/hot-card254/index.js'});require("searchpackage/components/hot-card254/index.js");$gwx4_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_3 || [];
function gz$gwx4_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_3=true;
var x=['./searchpackage/search/components/activity-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/activity-list/index.wxml'] = [$gwx4_XC_3, './searchpackage/search/components/activity-list/index.wxml'];else __wxAppCode__['searchpackage/search/components/activity-list/index.wxml'] = $gwx4_XC_3( './searchpackage/search/components/activity-list/index.wxml' );
	;__wxRoute = "searchpackage/search/components/activity-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/activity-list/index.js";define("searchpackage/search/components/activity-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce"))&&t.__esModule?t:{default:t},i=require("../../../../utils/zhixiao.js");Component({properties:{itemdata:{type:Object,value:{}}},data:{},methods:{activityTap:(0,e.default)((function(){var t=this.data.itemdata,e=t.key,a=t.extInfo,s=t.extInfo,c=s.cityid,d=s.seriesid;switch(e){case"zhixiao":getApp().AH_STAT.Event.stat("evt","click","auto_mini_search_result_zytactivity_click",{cityid:c,seriesid:d}),(0,i.activityNavigateTo)(a,6859886)}}),200)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/activity-list/index.js'});require("searchpackage/search/components/activity-list/index.js");$gwx4_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_4 || [];
function gz$gwx4_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[7],[3,'brandSite']],[[6],[[7],[3,'brandSite']],[3,'key']]],[[2,'&&'],[[7],[3,'searchKey']],[[6],[[7],[3,'searchKey']],[3,'key']]]])
Z([3,'ad__card__box'])
Z([[2,'&&'],[[7],[3,'brandSite']],[[6],[[7],[3,'brandSite']],[3,'key']]])
Z([3,'ad__factory'])
Z([[6],[[6],[[6],[[7],[3,'brandSite']],[3,'adData']],[3,'adResources']],[3,'length']])
Z([3,'resource resource-default'])
Z([3,'bannerBox'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'brandSite']],[3,'adData']],[3,'adResources']],[3,'length']],[1,1]])
Z([[2,'==='],[[6],[[6],[[6],[[7],[3,'brandSite']],[3,'adData']],[3,'adResources']],[3,'length']],[1,1]])
Z([[6],[[6],[[6],[[7],[3,'brandSite']],[3,'adData']],[3,'adSeries']],[3,'length']])
Z([[2,'&&'],[[7],[3,'searchKey']],[[6],[[7],[3,'searchKey']],[3,'key']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_4=true;
var x=['./searchpackage/search/components/ad-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_4_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',1,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,2,e,s,gg)){o0.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',3,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,4,e,s,gg)){lCB.wxVkey=1
var tEB=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,7,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,8,e,s,gg)){bGB.wxVkey=1
}
eFB.wxXCkey=1
bGB.wxXCkey=1
_(lCB,tEB)
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,9,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(o0,oBB)
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,10,e,s,gg)){cAB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(c8,h9)
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/ad-card/index.wxml'] = [$gwx4_XC_4, './searchpackage/search/components/ad-card/index.wxml'];else __wxAppCode__['searchpackage/search/components/ad-card/index.wxml'] = $gwx4_XC_4( './searchpackage/search/components/ad-card/index.wxml' );
	;__wxRoute = "searchpackage/search/components/ad-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/ad-card/index.js";define("searchpackage/search/components/ad-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../utils/debounce.js")),n=s(require("../../../../utils/util.js")),a=require("../../../../service/handleAdData.js");function s(e){return e&&e.__esModule?e:{default:e}}var i=[];Component({properties:{statinfo:{type:Object,value:{match_word:"",query_keyword:"",match_word_cate_id:"0",match_word_id:"0"}}},data:{current:0,brandSite:{},searchKey:{}},lifetimes:{attached:function(){this.getBaseSweet()},detached:function(){i=[]}},methods:{getBaseSweet:function(){var r=this;return t(e().mark((function t(){var n,s,i,c,o,u,d,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data.statinfo,s=n.match_word,i=n.query_keyword,c=n.match_word_id,o=n.match_word_cate_id,e.prev=1,e.next=4,(0,a.getAdBySearch)({psids:"9796,9797",wd:"".concat(s,"|").concat(i),wdc:c,wdt:o,ip:"$[ip]"});case 4:u=e.sent,d=u.filter((function(e){return"9796"===e.key})),l=u.filter((function(e){return"9797"===e.key})),r.setData({brandSite:d.length?d[0]:[],searchKey:l.length?l[0]:[]},(function(){u.map((function(e){getApp().businesReport(e.pvurls),r.searchObserver(e)}))})),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),console.error(e.t0);case 13:case"end":return e.stop()}}),t,null,[[1,10]])})))()},getCacheIndex:function(e){return i.findIndex((function(t){return t.observer===e}))},searchObserver:function(e){var t=this.getCacheIndex(e.adDom);-1==t&&(i.push({observer:e.adDom,service:null}),t=this.getCacheIndex(e.adDom)),i[t].service&&(i[t].service.disconnect(),i[t].service=null),i[t].service=wx.createIntersectionObserver(this,{observeAll:!0}),i[t].service.relativeToViewport({top:-80,bottom:-80}).observe(".".concat(e.adDom),(function(t){0!=t.intersectionRatio&&getApp().AH_STAT.Event.stat("evt","show",e.showPoint)}))},swiperChange:function(e){var t=e.detail.current,r=this.data.brandSite;if(r.adData.adResources.length){var n=r.adData.adResources[t];this.setData({current:t}),n.pvurls&&n.pvurls.length&&getApp().businesReport(n.pvurls),n.showPoint&&getApp().AH_STAT.Event.stat("evt","show",n.showPoint,{position:t})}},pageUrl:(0,r.default)((function(e){var t=e.currentTarget.dataset.item;t.clickurls&&t.clickurls.length&&getApp().businesReport(t.clickurls,"click"),t.reportPoint&&getApp().AH_STAT.Event.stat("evt","click",t.reportPoint,""),n.default.sweetJumpToNext(t)}),200)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/ad-card/index.js'});require("searchpackage/search/components/ad-card/index.js");$gwx4_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_5 || [];
function gz$gwx4_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([3,'subtab-list'])
Z([[7],[3,'showSort']])
Z([[7],[3,'showSortPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_5=true;
var x=['./searchpackage/search/components/app-subtab-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_5_1()
var xIB=_mz(z,'view',['bindtouchmove',0,'bindtouchstart',1,'class',1],[],e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,3,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,4,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(r,xIB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/app-subtab-list/index.wxml'] = [$gwx4_XC_5, './searchpackage/search/components/app-subtab-list/index.wxml'];else __wxAppCode__['searchpackage/search/components/app-subtab-list/index.wxml'] = $gwx4_XC_5( './searchpackage/search/components/app-subtab-list/index.wxml' );
	;__wxRoute = "searchpackage/search/components/app-subtab-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/app-subtab-list/index.js";define("searchpackage/search/components/app-subtab-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var o=0;Component({properties:{tabName:String,current:{type:String,observer:function(t,e){this.changeScroll(t,e)}},items:{type:Array,observer:function(t,e){this.changeScroll(t,e)}},showSort:{type:Boolean,value:!1},sortList:{type:Array,value:[{text:"默认排序",checked:!0},{text:"价格从低到高"},{text:"价格从高到低"},{text:"关注度从高到低"}]},showSortPopup:{type:Boolean,value:!1,observer:function(t){this.triggerEvent("onShowPopup",t)}},sortTextColor:{type:String,value:"#828CA0"},initSortSelected:{type:Boolean,value:!0}},data:{showSortPopup:!1},methods:{changeScroll:(0,e.default)((function(){var t=this.data;t.current,t.items})),navClick:function(t){var e=this.data,o=e.sortList,r=e.initSortSelected,a=t.currentTarget.dataset.obj;r&&(o.forEach((function(t){return t.checked=!1})),o[0].checked=!0,this.setData({sortList:o})),this.triggerEvent("change",a)},clickSort:function(t){var e=this.data.showSortPopup;this.setData({showSortPopup:!e}),this.triggerEvent("clickSort","点击排序")},clickSortItem:function(t){var e=t.currentTarget.dataset.index,o=this.data.sortList;o.forEach((function(t){t.checked=!1})),this.triggerEvent("sortItem",e),o[e].checked=!0,this.setData({sortList:o,showSortPopup:!1})},clickMask:function(t){this.setData({showSortPopup:!1})},touchStart:function(t){o=t.touches[0].pageY},touchMove:function(t){var e=t.touches[0].pageY;Math.abs(e-o)>=10&&this.setData({showSortPopup:!1})}}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/app-subtab-list/index.js'});require("searchpackage/search/components/app-subtab-list/index.js");$gwx4_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_6 || [];
function gz$gwx4_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapSeries'])
Z([3,'brand__series__item'])
Z([[6],[[7],[3,'itemdata']],[3,'pricereduction']])
Z([3,'brand__series__right'])
Z([[6],[[7],[3,'itemdata']],[3,'label_text']])
Z([3,'rankingTap'])
Z([3,'brand__series__ranking__box'])
Z([[6],[[7],[3,'itemdata']],[3,'isRankingJump']])
Z([[6],[[7],[3,'itemdata']],[3,'urltype_text']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_6=true;
var x=['./searchpackage/search/components/brand-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_6_1()
var hMB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
}
var cOB=_n('view')
_rz(z,cOB,'class',3,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,4,e,s,gg)){oPB.wxVkey=1
}
var aRB=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,7,e,s,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(cOB,aRB)
var lQB=_v()
_(cOB,lQB)
if(_oz(z,8,e,s,gg)){lQB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
_(hMB,cOB)
oNB.wxXCkey=1
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/brand-series/index.wxml'] = [$gwx4_XC_6, './searchpackage/search/components/brand-series/index.wxml'];else __wxAppCode__['searchpackage/search/components/brand-series/index.wxml'] = $gwx4_XC_6( './searchpackage/search/components/brand-series/index.wxml' );
	;__wxRoute = "searchpackage/search/components/brand-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/brand-series/index.js";define("searchpackage/search/components/brand-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},i=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=r(t);if(i&&i.has(e))return i.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var s in e)if("default"!==s&&Object.prototype.hasOwnProperty.call(e,s)){var c=n?Object.getOwnPropertyDescriptor(e,s):null;c&&(c.get||c.set)?Object.defineProperty(a,s,c):a[s]=e[s]}a.default=e,i&&i.set(e,a);return a}(require("../../../../utils/util"));function r(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(r=function(e){return e?i:t})(e)}var a={allBrandSeriesUsedList:""};Component({properties:{itemdata:Object,index:Number,keyWord:String,pageKey:String},data:{},lifetimes:{attached:function(){var e=this.data,t=e.pageKey,i=e.itemdata,r=i.isState,n=i.state,s=i.urltype;if(!r&&4===s&&[40,0].includes(n)){var c="";"filter"===t&&(c="4|127|1837|0|205502|304574"),"search"===t&&(c="4|127|1837|0|205502|304576"),a.allBrandSeriesUsedList=c}}},pageLifetimes:{show:function(){var e=this.data,t=e.pageKey,i=e.itemdata,r=i.isState,n=i.state,s=i.urltype;if(!r&&4===s&&[40,0].includes(n)){var c="";"filter"===t&&(c="4|127|1837|0|205502|304574"),"search"===t&&(c="4|127|1837|0|205502|304576"),a.allBrandSeriesUsedList=c}}},methods:{tapSeries:(0,t.default)((function(){var e=this.data,t=e.itemdata.seriesid,i=e.keyWord;this.triggerEvent("jump",{clickEvent:"auto_search_findcarbox_carpage_click",jumptype:2,jumpto:"/car-package/pages/series/index?openfrom=search&query=".concat(i,"&seriesid=").concat(t)})}),300),rankingTap:(0,t.default)((function(){var e=this.data.itemdata,t=e.isRankingJump,r={page:"carSalesSort",value:e.levelid};t&&this.triggerEvent("jump",{clickEvent:"",jumptype:2,jumpto:"/package2/pages/carRanking/index?".concat(i.queryString(r))})}),300),inquiry:(0,t.default)((function(e){var t=this.data,i=t.itemdata,r=i.seriesid,n=i.isState,s=i.linkType,c=i.state,u=i.urltype,p=i.urltype_text,d=t.index,o=t.keyWord;"查看详情"!==p?n||4!==u||![40,0].includes(c)?n&&this.triggerEvent("inquiry",{seriesid:r,position:d,linkType:s}):this.triggerEvent("jump",{clickEvent:"auto_search_findcarbox_usedcar_click",jumptype:2,jumpto:"/usedcar-package/pages/list/index?seriesid=".concat(r,"&linkid=").concat(a[s]),params:{linkType:s,seriesid:r}}):this.triggerEvent("jump",{clickEvent:"",jumptype:2,jumpto:"/car-package/pages/series/index?openfrom=search&query=".concat(o,"&seriesid=").concat(r),clickExt:{seriesid:r}})}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/brand-series/index.js'});require("searchpackage/search/components/brand-series/index.js");$gwx4_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_7 || [];
function gz$gwx4_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_7=true;
var x=['./searchpackage/search/components/car-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/car-card/index.wxml'] = [$gwx4_XC_7, './searchpackage/search/components/car-card/index.wxml'];else __wxAppCode__['searchpackage/search/components/car-card/index.wxml'] = $gwx4_XC_7( './searchpackage/search/components/car-card/index.wxml' );
	;__wxRoute = "searchpackage/search/components/car-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/car-card/index.js";define("searchpackage/search/components/car-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{itemdata:Object,keyWord:String,index:Number},data:{},methods:{tapSeries:(0,t.default)((function(){var e=this.data,t=e.itemdata,i=t.__pvInfo,r=t.seriesId,a=e.keyWord;getApp().AH_STAT.Event.stat("evt","click","auto_search_findchanner_carpage_click"),this.triggerEvent("jump",{clickEvent:"auto_mini_search_result_list_car_list_click",jumptype:2,jumpto:"/car-package/pages/series/index?openfrom=search&query=".concat(a,"&seriesid=").concat(r),clickExt:{seriesid:r}}),this.triggerEvent("click",{object_id:null,stra:i})}),300),inquiry:(0,t.default)((function(e){var t=this.data,i=t.itemdata,r=i.seriesId,a=i.isState,s=i.linkType,c=t.index;a&&this.triggerEvent("inquiry",{seriesid:r,position:c,linkType:s})}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/car-card/index.js'});require("searchpackage/search/components/car-card/index.js");$gwx4_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_8 || [];
function gz$gwx4_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hideClick'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_8=true;
var x=['./searchpackage/search/components/pop-filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_8_1()
var oVB=_mz(z,'pop-up',['bind:close',0,'show',1],[],e,s,gg)
_(r,oVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/pop-filter/index.wxml'] = [$gwx4_XC_8, './searchpackage/search/components/pop-filter/index.wxml'];else __wxAppCode__['searchpackage/search/components/pop-filter/index.wxml'] = $gwx4_XC_8( './searchpackage/search/components/pop-filter/index.wxml' );
	;__wxRoute = "searchpackage/search/components/pop-filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/pop-filter/index.js";define("searchpackage/search/components/pop-filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{safeArea:{type:Boolean,value:!0},childs:Object},data:{show:!1},methods:{hideClick:(0,i.default)((function(){this.setData({show:!1})}),300),showClick:(0,i.default)((function(){this.setData({show:!0})}),300),labelTap:(0,i.default)((function(e){var i=e.currentTarget.dataset.item,t=this.data.childs,n=t.childs[t.findex].data[t.index].children.filter((function(e){return"全部"===e.name})),d=!1;(n.length&&(d=!n[0].isChecked),t.childs[t.findex].data[t.index].children.map((function(e){"全部"===i.name?e.isChecked=d:i.name===e.name&&i.type===e.type&&(e.isChecked=!e.isChecked,e.isCheckbox=!e.isCheckbox)})),n.length)&&(t.childs[t.findex].data[t.index].children.length-1===(t.childs[t.findex].data[t.index].children.filter((function(e){return"全部"!==e.name})).filter((function(e){return e.isChecked})).length||0)?t.childs[t.findex].data[t.index].children.map((function(e){"全部"===e.name&&(e.isChecked=!0)})):t.childs[t.findex].data[t.index].children.map((function(e){"全部"===e.name&&"全部"!==i.name&&(e.isChecked=!1)})));this.setData({childs:t})}),300),selectParamsTap:(0,i.default)((function(){var e=this.data.childs,i=e.childs[e.findex].data[e.index].children;i.map((function(e){e.isChecked?e.isCheckbox=!0:e.isCheckbox=!1}));var t=i.filter((function(e){return e.isCheckbox}));e.childs[e.findex].data[e.index].isChecked=t.length>0,e.childs[e.findex].data[e.index].isCheckbox=t.length>0,this.triggerEvent("select",e),this.hideClick()}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/pop-filter/index.js'});require("searchpackage/search/components/pop-filter/index.js");$gwx4_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_9 || [];
function gz$gwx4_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'historys']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'guessList']],[3,'length']],[[6],[[7],[3,'level']],[3,'length']]],[[6],[[7],[3,'price']],[3,'length']]])
Z([[7],[3,'orientSetting']])
Z([3,'guess__box'])
Z([3,'content'])
Z([[6],[[7],[3,'guessList']],[3,'length']])
Z([[6],[[7],[3,'price']],[3,'length']])
Z([[2,'&&'],[[7],[3,'guessLoaded']],[[2,'||'],[[2,'||'],[[7],[3,'isShowSaleRanking']],[[7],[3,'isShowPriceOffRanking']]],[[7],[3,'isShowWordSortRanking']]]])
Z([3,'hot_scroll__box'])
Z([[7],[3,'isShowSaleRanking']])
Z([[7],[3,'isShowPriceOffRanking']])
Z([[7],[3,'isShowWordSortRanking']])
Z([[7],[3,'guessLoaded']])
Z([1,false])
Z([3,'103'])
Z([3,'9444'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_9=true;
var x=['./searchpackage/search/components/s-before/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_9_1()
var oXB=_v()
_(r,oXB)
if(_oz(z,0,e,s,gg)){oXB.wxVkey=1
var o2B=_n('layout')
o2B.attr['canIcon']=true
_(oXB,o2B)
}
var fYB=_v()
_(r,fYB)
if(_oz(z,1,e,s,gg)){fYB.wxVkey=1
var c3B=_n('layout')
_rz(z,c3B,'title',2,e,s,gg)
var o4B=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,6,e,s,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(c3B,o4B)
_(fYB,c3B)
}
var cZB=_v()
_(r,cZB)
if(_oz(z,7,e,s,gg)){cZB.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',8,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,9,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,11,e,s,gg)){o0B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
_(cZB,t7B)
}
var h1B=_v()
_(r,h1B)
if(_oz(z,12,e,s,gg)){h1B.wxVkey=1
var xAC=_mz(z,'resources-banner',['city',13,'clientType',1,'psId',2],[],e,s,gg)
_(h1B,xAC)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-before/index.wxml'] = [$gwx4_XC_9, './searchpackage/search/components/s-before/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-before/index.wxml'] = $gwx4_XC_9( './searchpackage/search/components/s-before/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-before/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-before/index.js";define("searchpackage/search/components/s-before/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.uncodeUtf16=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=d(require("../../../../utils/cache/cacheutil.js")),n=d(require("../../../../service/location.js")),i=d(require("../../../../requests/request.js")),r=d(require("../../../../utils/debounce.js")),o=d(require("../../../../service/getSetting.js")),s=require("../../../../utils/ImageCommon.js"),c=d(require("../../../../service/user.js")),u=require("../../../../utils/liveSourceidData");function d(e){return e&&e.__esModule?e:{default:e}}var l,g=[{name:"大众"},{name:"丰田"},{name:"奔驰"},{name:"本田"},{name:"宝马"},{name:"奥迪"},{name:"长安"},{name:"比亚迪"},{name:"特斯拉"}];function p(e){var t=c.default.getUser()||{},a=e.data.cityInfo.cityid;i.default.GetSearchMiddlePage({data:{mark:"new",perscont:1,deviceid:getApp().globalData.openid,userid:t.userid,cityid:a,pm:1}}).then((function(t){if(t.returncode)throw t;var a=t.result,n=a.recommend,i=a.brand,r=a.price,o=a.level;e.setData({recommend:n.length?n:g,guessList:i.map((function(e){return e.logo=s.ImageCommon.ConvartImage(e.logo,"72x72_c40_"),e})),price:r,level:o}),setTimeout((function(){e.setData({guessLoaded:!0})}),500)})).catch((function(t){console.log("error",t),e.setData({recommend:g}),setTimeout((function(){e.setData({guessLoaded:!0})}),500)})),i.default.GetRecForMiddlePage({data:{hscount:20,uid:t.userid}}).then((function(t){if(0===t.returncode){var a=t.result.historys;a.map((function(e,t){e.isShow=t<20})),e.setData({historys:a},(function(){if(0===a.length)f(e);else{var t=a.map((function(e){return e.name})).join(",");getApp().ah_stat().Event.stat("evt","show","search_middle_history_show",t)}}))}else f(e)})).catch((function(t){console.log("error",t),f(e)}))}function f(e){a.default.get("cachekey.SearchHistory").then((function(t){if(t=t||[],e.setData({historys:t.filter((function(e){return e.name}))},(function(){})),t&&t.length){var a=t.map((function(e){return e.value})).join(",");getApp().ah_stat().Event.stat("evt","show","search_middle_history_show",a)}}))}Component({properties:{cityInfo:Object},data:{isCompReady:!1,historys:[],current:"all",hotSearchList:[],recommend:[],hisShow:!1,initNum:0,month:"",saleRanking:[],priceOffRanking:[],wordSortRanking:[],contentRanking:[],liveRanking:[],isShowTwo:!1,contentSpare:[{infoid:12405530,infotype:3,title:"帕萨特、凯美瑞、雅阁三车对比 谁才是年轻人的最爱"},{infoid:12471598,infotype:3,title:"全新雷克萨斯LM，我找来了研发负责人一起聊！"},{infoid:12420950,infotype:3,title:"全网首试，十万级城市精品小车比亚迪海鸥"},{infoid:12434010,infotype:3,title:"新款GLC动态首试，这才是奔驰该有的换代"},{infoid:12412542,infotype:3,title:"我心动了！首试极氪X"},{infoid:12382666,infotype:3,title:"海豹真能干翻Model 3? 对比试驾之后才知道"},{infoid:12419691,infotype:3,title:"锐界L对比汉兰达：士别三日，家用三排SUV怎么看？"},{infoid:12385634,infotype:3,title:"六车勇闯智能驾驶辅助禁区，谁是智驾“最强王者”？"},{infoid:12381730,infotype:3,title:"三连杆+弱鸡动力的销冠？容我客观说说宋PLUS Dmi"},{infoid:12423982,infotype:3,title:"11万级的新款AION Y，除了香还是香！"}],isShowLiveRanking:!0,isShowSaleRanking:!1,isShowPriceOffRanking:!1,isShowWordSortRanking:!1,guessLoaded:!1,orientSetting:"猜你想选"},lifetimes:{attached:(l=t(e().mark((function t(){var a,n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.__sectionShow=!0,a=getCurrentPages(),n=a[a.length-1],getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_middle_pv",n.options),n.__searchBefore=this,p(this),getApp().ah_stat().pvBegin("view/search/index/middle"),this.getSaleRanking(),this.getPriceOffRanking(),this.getWordSortRanking(),e.next=12,(0,o.default)();case 12:i=e.sent,this.setData({orientSetting:1==i?"猜你想选":"热门搜索"});case 14:case"end":return e.stop()}}),t,this)}))),function(){return l.apply(this,arguments)}),detached:function(){this.__sectionShow=!1,getApp().ah_stat().pvEnd("view/search/index/middle")},ready:function(){this.setData({isCompReady:!0})}},pageLifetimes:{show:function(){if(this.__sectionShow){getApp().ah_stat().pvBegin("view/search/index/middle");var e=getCurrentPages(),t=e[e.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_middle_pv",t.options)}},hide:function(){getApp().ah_stat().pvEnd("view/search/index/middle")}},methods:{searchName:(0,r.default)((function(e){var t=e.currentTarget.dataset,a=t.name,n=t.type;this.triggerEvent("search",a),"history"===n&&getApp().ah_stat().Event.stat("evt","click","search_middle_history_click",{query:a}),["brand","adj","price"].includes(n)&&getApp().ah_stat().Event.stat("evt","click","auto_search_middle_guess_click",{argv:n}),"recommend"===n&&getApp().ah_stat().Event.stat("evt","click","auto_search_find_click")}),300),deleteHistory:(0,r.default)((function(){var e=this;wx.showModal({title:"确认删除所有搜索历史",confirmText:"确认",success:function(t){t.confirm&&(e.setData({historys:[]},(function(){!function(){var e=c.default.getUser()||{};try{a.default.remove("cachekey.SearchHistory")}catch(e){console.log(e)}if(!e.userid)return;i.default.delSearchHistory({data:{userId:e.userid}})}()})),getApp().ah_stat().Event.stat("evt","click","search_middle_history_delete_click"),getApp().ah_stat().Event.stat("evt","click","auto_search_middle_history_delete_click",{argv:"middle"}))}})}),300),goCarRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_sales_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index"})},goPriceOffRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_priceoff_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carPriceOffSort"})},goWordSortRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_wordsort_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carWordSort"})},goSeries:function(e){var t=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_sales_click",{seriesid:t}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},inquiryTap:function(e){var t=e.currentTarget.dataset,a=t.id,n=t.type,i="4|127|1837|0|205985|305302";"priceOff"==n&&(i="4|127|1838|0|205986|305303"),"wordSort"==n&&(i="4|127|1838|0|205987|305303"),getApp().inquiry({linkid:i,seriesid:a,windowType:-1})},goLiveRoom:function(e){var t=e.currentTarget.dataset.item,a=u.sourceids.search_page_live||0;(0,u.applyEvt)("click",{sourceid:a,roomber:t.liveId}),wx.navigateTo({url:"/tool-package/pages/live-room/index?objectid=".concat(t.liveId,"&sourceid=").concat(a)})},getSaleRanking:function(){var a=this;return t(e().mark((function t(){var n,r,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getRankingTab({data:{pm:2,pluginversion:"11.36.5",from:10}});case 3:0==(n=e.sent).returncode&&(r=n.result.tablist,o="",r.map((function(e){e.toplist.map((function(e){"date"==e.parameter&&e.list.map((function(e){e.selected&&(o=e.value)}))}))})),o&&(c={pm:2,channel:0,from:10,date:o,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:1},i.default.getSeriesSaleRankV2({data:c}).then((function(e){if(0==e.returncode){var t=e.result.list||[];t=t.map((function(e){return e.logo=s.ImageCommon.ConvartImage(e.seriesimage,"160x0_q100_"),{price:e.priceinfo,img:e.logo,id:e.seriesid,name:e.seriesname,salecnt:e.salecount}})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_sales_show"),a.setData({saleRanking:t,isShowSaleRanking:!0})}})).catch((function(e){a.setData({isShowSaleRanking:!1})})))),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),t,null,[[0,7]])})))()},getPriceOffRanking:function(){var e=this;n.default.getArea().then((function(t){var a={pm:2,cityid:t.cityid,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:"3",model:1,from:10,channel:0,isnewenergy:0,koubei_type:0,fueltype:0,province_id:t.provinceid};i.default.getSeriesSaleRankV2({data:a}).then((function(t){if(0==t.returncode){var a=t.result.list||[],n=[];a=a.map((function(e){var t="暂无报价";e.seriespnglogo=s.ImageCommon.ConvartImage(e.series_image,"160x0_q100_");try{if(e.min_price&&"暂无报价"!=e.min_price){var a=(e.min_price/1e4).toFixed(2),i=(e.max_price/1e4).toFixed(2);t=a==i?"".concat(a,"万"):"".concat(a,"-").concat(i,"万")}}catch(e){}var r=e.spec_max_price-e.spec_price,o=!1;r>=1e4&&(o=!0,r=(r/1e4).toFixed(2)),n.push({price:t,id:e.series_id,name:e.series_name,img:e.seriespnglogo,maxPriceOff:r,isfixed:o})})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_priceOff_show"),e.setData({priceOffRanking:n,isShowPriceOffRanking:!0})}else e.setData({isShowPriceOffRanking:!1})})).catch((function(t){e.setData({isShowPriceOffRanking:!1})}))}))},getWordSortRanking:function(){var e=this;i.default.getSeriesSaleRankV2({data:{pm:2,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:"4",model:1,from:10,channel:0,isnewenergy:0,fueltype:0}}).then((function(t){if(0==t.returncode){var a=t.result.list||[],n=[];a=a.map((function(e){e.seriespnglogo=s.ImageCommon.ConvartImage(e.seriesimage,"160x0_q100_"),n.push({price:e.priceinfo,id:e.seriesid,name:e.seriesname,img:e.seriespnglogo,score:e.score,number:e.number,righttextone:e.righttextone})})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_wordSort_show"),e.setData({wordSortRanking:n,isShowWordSortRanking:!0})}else e.setData({isShowWordSortRanking:!1})})).catch((function(t){e.setData({isShowWordSortRanking:!1})}))},getContentRank:function(a){var n=this;return t(e().mark((function t(){var r,o,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=h()[0],o={rankType:2,rankCategory:8,currentDate:a||r,start:1,takeCount:10},e.prev=2,e.next=5,i.default.getContentRank({data:o});case 5:if(!(s=e.sent).returncode&&s.result){e.next=8;break}throw s;case 8:if(0!=(c=s.result.items.map((function(e){return{infoid:e.infodetaildto.infoid,infotype:e.infodetaildto.infotype,title:e.infodetaildto.title}}))).length){e.next=16;break}if(!a||a!=h()[1]){e.next=13;break}return n.setData({contentRanking:n.data.contentSpare}),e.abrupt("return");case 13:n.getContentRank(h()[1]),e.next=18;break;case 16:n.setData({contentRanking:c}),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_connet_show");case 18:e.next=23;break;case 20:e.prev=20,e.t0=e.catch(2),n.setData({contentRanking:n.data.contentSpare});case 23:case"end":return e.stop()}}),t,null,[[2,20]])})))()},getLiveRank:function(){var a=this;return t(e().mark((function t(){var n,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getSearchLiveRanking({data:{}});case 3:if(!(n=e.sent).returncode&&n.result&&0!=n.result.length){e.next=7;break}throw a.setData({isShowLiveRanking:!1}),n;case 7:r=(r=n.result.slice(0,8)).map((function(e){return(0,u.applyEvt)("show",{sourceid:u.sourceids.search_page_live||0,roomber:e.liveId}),e.vvCount>1e4&&(e.vvCount=(e.vvCount/1e4).toFixed(1)+"W"),e})),a.setData({liveRanking:r}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),console.log(e.t0),a.setData({isShowLiveRanking:!1});case 16:case"end":return e.stop()}}),t,null,[[0,12]])})))()},goContent:(0,r.default)((function(e){var t=e.currentTarget.dataset,a=t.id,n=t.type,i=function(e,t){switch(t){case 1:return"/detailpackage/pages/lighttext/lighttext?objectid=".concat(e);case 2:return"/detailpackage/pages/chejiahao-article/index?objectid=".concat(e);case 3:return"/detailpackage/pages/chejiahao-video/index?objectid=".concat(e);case 7:return"/detailpackage/pages/carshow/carshow?objectid=".concat(e)}}(a,n);getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_connet_click",{id:a,infotype:n}),wx.navigateTo({url:i})}),300),onUnload:function(){;"all"}}});exports.uncodeUtf16=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=/\&#.*?;/g,a=e.replace(t,(function(e){var t,a,n;return 9==e.length?(n=parseInt(e.match(/[0-9]+/g)),t=Math.floor((n-65536)/1024)+55296,a=(n-65536)%1024+56320,unescape("%u"+t.toString(16)+"%u"+a.toString(16))):e}));return a};function h(){var e=new Date,t=e.getTime(),a=e.getDay(),n=t-24*((a=0==a?7:a)-1)*60*60*1e3,i=n-6048e5;return[v(n),v(i)]}function v(e){return(e=new Date(e)).getFullYear()+"-"+((e.getMonth()+1<10?"0"+(e.getMonth()+1):e.getMonth()+1)+"-")+(e.getDate()+" ")}
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-before/index.js'});require("searchpackage/search/components/s-before/index.js");$gwx4_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_10 || [];
function gz$gwx4_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'box '],[[7],[3,'boxStyle']]])
Z([[6],[[7],[3,'itemdata']],[3,'isvideo']])
Z([3,'clickAction'])
Z([3,'itemdata'])
Z([[6],[[7],[3,'itemdata']],[3,'jumpUrl']])
Z([3,'data__title'])
Z([3,'titleTag'])
Z([[6],[[7],[3,'itemdata']],[3,'title']])
Z([[2,'||'],[[6],[[7],[3,'itemdata']],[3,'left_ext']],[[6],[[7],[3,'itemdata']],[3,'right_ext']]])
Z([3,'leftTag'])
Z([[2,'&&'],[[6],[[7],[3,'itemdata']],[3,'images']],[[2,'>='],[[6],[[6],[[7],[3,'itemdata']],[3,'images']],[3,'length']],[1,3]]])
Z(z[2])
Z(z[3])
Z([3,'none'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'img'])
Z([[6],[[7],[3,'itemdata']],[3,'images']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z(z[8])
Z(z[9])
Z(z[19])
Z(z[2])
Z(z[3])
Z(z[13])
Z(z[4])
Z([[2,'==='],[[7],[3,'imgSize']],[1,'little']])
Z([3,'display: flex;'])
Z([3,'cardLeft'])
Z([3,'itemdata__flex itemdata__one'])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'>'],[[6],[[6],[[7],[3,'itemdata']],[3,'images']],[3,'length']],[1,0]])
Z([3,'imageTag'])
Z([[2,'==='],[[7],[3,'imgSize']],[1,'big']])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[2])
Z(z[3])
Z(z[13])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_10=true;
var x=['./searchpackage/search/components/s-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_10_1()
var fCC=_n('view')
_rz(z,fCC,'class',0,e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,1,e,s,gg)){cDC.wxVkey=1
var hEC=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',5,e,s,gg)
var lIC=_n('slot')
_rz(z,lIC,'name',6,e,s,gg)
_(cGC,lIC)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,7,e,s,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
_(hEC,cGC)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,8,e,s,gg)){oFC.wxVkey=1
var aJC=_n('slot')
_rz(z,aJC,'name',9,e,s,gg)
_(oFC,aJC)
}
oFC.wxXCkey=1
_(cDC,hEC)
}
else if(_oz(z,10,e,s,gg)){cDC.wxVkey=2
var tKC=_mz(z,'navigator',['bindtap',11,'class',1,'hoverClass',2,'url',3],[],e,s,gg)
var bMC=_n('view')
_rz(z,bMC,'class',15,e,s,gg)
var xOC=_n('slot')
_rz(z,xOC,'name',16,e,s,gg)
_(bMC,xOC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,17,e,s,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
_(tKC,bMC)
var oPC=_v()
_(tKC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,21,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,19,fQC,e,s,gg,oPC,'img','index','index')
var eLC=_v()
_(tKC,eLC)
if(_oz(z,22,e,s,gg)){eLC.wxVkey=1
var lWC=_n('slot')
_rz(z,lWC,'name',23,e,s,gg)
_(eLC,lWC)
}
eLC.wxXCkey=1
_(cDC,tKC)
}
else if(_oz(z,24,e,s,gg)){cDC.wxVkey=3
var aXC=_mz(z,'navigator',['bindtap',25,'class',1,'hoverClass',2,'url',3],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,29,e,s,gg)){tYC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'style',30,e,s,gg)
var x3C=_n('slot')
_rz(z,x3C,'name',31,e,s,gg)
_(b1C,x3C)
var o4C=_n('view')
_rz(z,o4C,'class',32,e,s,gg)
var c6C=_n('view')
_rz(z,c6C,'class',33,e,s,gg)
var o8C=_n('slot')
_rz(z,o8C,'name',34,e,s,gg)
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,35,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
_(o4C,c6C)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,36,e,s,gg)){f5C.wxVkey=1
var c9C=_n('slot')
_rz(z,c9C,'name',37,e,s,gg)
_(f5C,c9C)
}
f5C.wxXCkey=1
_(b1C,o4C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,38,e,s,gg)){o2C.wxVkey=1
var o0C=_n('slot')
_rz(z,o0C,'name',39,e,s,gg)
_(o2C,o0C)
}
o2C.wxXCkey=1
_(tYC,b1C)
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,40,e,s,gg)){eZC.wxVkey=1
var aBD=_n('view')
_rz(z,aBD,'class',41,e,s,gg)
var eDD=_n('slot')
_rz(z,eDD,'name',42,e,s,gg)
_(aBD,eDD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,43,e,s,gg)){tCD.wxVkey=1
}
tCD.wxXCkey=1
_(eZC,aBD)
var lAD=_v()
_(eZC,lAD)
if(_oz(z,44,e,s,gg)){lAD.wxVkey=1
var bED=_n('slot')
_rz(z,bED,'name',45,e,s,gg)
_(lAD,bED)
}
lAD.wxXCkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
_(cDC,aXC)
}
else{cDC.wxVkey=4
var oFD=_mz(z,'navigator',['bindtap',46,'class',1,'hoverClass',2,'url',3],[],e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'class',50,e,s,gg)
var cJD=_n('slot')
_rz(z,cJD,'name',51,e,s,gg)
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,52,e,s,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
_(oFD,oHD)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,53,e,s,gg)){xGD.wxVkey=1
var hKD=_n('slot')
_rz(z,hKD,'name',54,e,s,gg)
_(xGD,hKD)
}
xGD.wxXCkey=1
_(cDC,oFD)
}
cDC.wxXCkey=1
_(r,fCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-card/index.wxml'] = [$gwx4_XC_10, './searchpackage/search/components/s-card/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-card/index.wxml'] = $gwx4_XC_10( './searchpackage/search/components/s-card/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-card/index.js";define("searchpackage/search/components/s-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({options:{multipleSlots:!0},properties:{playId:{type:Number,value:0},imgSize:{type:String,value:"little"},itemdata:{type:Object}},data:{},methods:{clickAction:(0,e.default)((function(t){var e=this.data.itemdata,i=t.currentTarget.dataset.url;this.setData({isVisited:!0}),i&&wx.navigateTo({url:i}),e.objid&&e.clickEvent&&(getApp().ah_stat().Event.stat("evt","click",e.clickEvent,e.clickExt||""),e.p&&e.p<=3&&getApp().ah_stat().Event.stat("evt","click","".concat(e.clickEvent,"_").concat(e.p),e.clickExt||"")),e.recmClick&&getApp().ah_stat().Event.stat("evt","click",e.recmClick,e.__clickinfo||""),e.__pvInfo&&this.triggerEvent("click",{object_id:e.p,stra:e.__pvInfo})}),300),maopao:function(t){},videoPlay:function(t){var e=t.detail.y,i=t.currentTarget.dataset.videoid;e=Math.round(e),this.triggerEvent("play",{id:i,top:Math.round(e/4*3),bottom:Math.round(getApp().globalData.windowHeight-e)})},playend:function(t){this.triggerEvent("end")}}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-card/index.js'});require("searchpackage/search/components/s-card/index.js");$gwx4_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_11 || [];
function gz$gwx4_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'items']])
Z([3,'index'])
Z([3,'searchSearchKey'])
Z([3,'sugitem'])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'wordtype']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'wordtype']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_11=true;
var x=['./searchpackage/search/components/s-ing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_11_1()
var cMD=_v()
_(r,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],aPD,lOD,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,aPD,lOD,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(bSD,xUD)
if(_oz(z,6,aPD,lOD,gg)){xUD.wxVkey=1
}
oTD.wxXCkey=1
xUD.wxXCkey=1
_(tQD,bSD)
return tQD
}
cMD.wxXCkey=2
_2z(z,0,oND,e,s,gg,cMD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-ing/index.wxml'] = [$gwx4_XC_11, './searchpackage/search/components/s-ing/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-ing/index.wxml'] = $gwx4_XC_11( './searchpackage/search/components/s-ing/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-ing/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-ing/index.js";define("searchpackage/search/components/s-ing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/objectSpread2"),i=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};function s(t,e){var i=[],s=e.indexOf(t);return-1===s?(i.push({match:!1,word:e}),i):(i.push({match:!1,word:e.substring(0,s)}),i.push({match:!0,word:e.substring(s,s+t.length)}),i.push({match:!1,word:e.substring(s+t.length)}),i=i.filter((function(t){return!!t.word.length})))}Component({properties:{keyWord:{type:String,value:""},subList:{type:Array,value:[],observer:"changeList"}},data:{},lifetimes:{attached:function(){this.__sectionShow=!0;var t=getCurrentPages(),e=t[t.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_suglist_pv",e.options),getApp().ah_stat().pvBegin("view/search/index/suglist")},detached:function(){this.__sectionShow=!1,getApp().ah_stat().pvEnd("view/search/index/suglist")}},pageLifetimes:{show:function(){if(this.__sectionShow){getApp().ah_stat().pvBegin("view/search/index/suglist");var t=getCurrentPages(),e=t[t.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_suglist_pv",e.options)}},hide:function(){getApp().ah_stat().pvEnd("view/search/index/suglist")}},methods:{changeList:function(){var t=this.data,i=t.subList,a=t.keyWord,r=(i||[]).map((function(t){return e(e({},t),{},{q:a,matchWords:s(a,t.match_word)})}));this.setData({items:r})},searchSearchKey:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("search",e.key),getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_click",{seriesid:e.wordid})}),300),jumptoNext:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;3==e.wordtype&&(getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_go_click",{seriesid:e.wordid}),wx.navigateTo({url:e.jumpSmallurl})),5==e.wordtype&&(getApp().ah_stat().Event.stat("evt","click","search_sug_consult_click",{seriesid:e.wordid}),getApp().inquiry({seriesid:e.wordid}))}),300),updateSearchKey:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("key",{event:"sug",value:e.key}),getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_list_click",{seriesid:e.wordid})}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-ing/index.js'});require("searchpackage/search/components/s-ing/index.js");$gwx4_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_12 || [];
function gz$gwx4_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'layout'])
Z([3,'layout__header'])
Z([[2,'!'],[[7],[3,'canIcon']]])
Z([3,'header-left'])
Z([3,'header-right'])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_12=true;
var x=['./searchpackage/search/components/s-layout/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_12_1()
var fWD=_n('view')
_rz(z,fWD,'class',0,e,s,gg)
var cXD=_n('view')
_rz(z,cXD,'class',1,e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,2,e,s,gg)){hYD.wxVkey=1
}
else{hYD.wxVkey=2
var oZD=_n('slot')
_rz(z,oZD,'name',3,e,s,gg)
_(hYD,oZD)
}
var c1D=_n('slot')
_rz(z,c1D,'name',4,e,s,gg)
_(cXD,c1D)
hYD.wxXCkey=1
_(fWD,cXD)
var o2D=_n('slot')
_rz(z,o2D,'name',5,e,s,gg)
_(fWD,o2D)
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-layout/index.wxml'] = [$gwx4_XC_12, './searchpackage/search/components/s-layout/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-layout/index.wxml'] = $gwx4_XC_12( './searchpackage/search/components/s-layout/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-layout/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-layout/index.js";define("searchpackage/search/components/s-layout/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{title:String,canIcon:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-layout/index.js'});require("searchpackage/search/components/s-layout/index.js");$gwx4_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_13 || [];
function gz$gwx4_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>='],[[6],[[7],[3,'promotionInfo']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'currentIndex']],[1,3]]])
Z([[7],[3,'promotionInfo']])
Z([3,'index'])
Z([3,'toInquiry'])
Z([3,'scroll__view__item'])
Z([[7],[3,'item']])
Z([3,'list__card'])
Z([[2,'&&'],[[7],[3,'promotionInfo']],[[2,'==='],[[7],[3,'typeId']],[1,4]]])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
Z([[2,'&&'],[[7],[3,'promotionInfo']],[[2,'==='],[[7],[3,'typeId']],[1,8]]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_13=true;
var x=['./searchpackage/search/components/search-advertising/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_13_1()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_mz(z,'view',['bindtap',3,'class',1,'data-item',2],[],o8D,b7D,gg)
var cBE=_n('view')
_rz(z,cBE,'class',6,o8D,b7D,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,7,o8D,b7D,gg)){hCE.wxVkey=1
var cEE=_v()
_(hCE,cEE)
if(_oz(z,8,o8D,b7D,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
}
var oDE=_v()
_(cBE,oDE)
if(_oz(z,9,o8D,b7D,gg)){oDE.wxVkey=1
}
hCE.wxXCkey=1
oDE.wxXCkey=1
_(fAE,cBE)
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=2
_2z(z,1,e6D,e,s,gg,t5D,'item','index','index')
}
a4D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/search-advertising/index.wxml'] = [$gwx4_XC_13, './searchpackage/search/components/search-advertising/index.wxml'];else __wxAppCode__['searchpackage/search/components/search-advertising/index.wxml'] = $gwx4_XC_13( './searchpackage/search/components/search-advertising/index.wxml' );
	;__wxRoute = "searchpackage/search/components/search-advertising/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/search-advertising/index.js";define("searchpackage/search/components/search-advertising/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{promotionInfo:Array,typeId:Number,currentIndex:Number,brandName:String},data:{},methods:{toInquiry:(0,t.default)((function(e){console.log(e);var t=e.currentTarget.dataset.item,a=t.landUrl,r=t.extend.positionId;wx.navigateTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(encodeURIComponent(a))}),"wx-sslb-brand"===r?getApp().ah_stat().Event.stat("evt","click","auto_sou_result_brand_advert_click"):"wx-sslb-series"===r&&getApp().ah_stat().Event.stat("evt","click","auto_sou_result_series_advert_click")}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/search-advertising/index.js'});require("searchpackage/search/components/search-advertising/index.js");$gwx4_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_14 || [];
function gz$gwx4_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindFocus'])
Z([3,'s-input-box'])
Z([[7],[3,'searchStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_14=true;
var x=['./searchpackage/search/components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_14_1()
var lGE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,2,e,s,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
_(r,lGE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/search/index.wxml'] = [$gwx4_XC_14, './searchpackage/search/components/search/index.wxml'];else __wxAppCode__['searchpackage/search/components/search/index.wxml'] = $gwx4_XC_14( './searchpackage/search/components/search/index.wxml' );
	;__wxRoute = "searchpackage/search/components/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/search/index.js";define("searchpackage/search/components/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{searchStatus:Boolean,sugList:Array,keyWord:{type:String,value:""},isClose:{type:Boolean,value:!1},searchword:String,searchFocus:{type:Boolean,value:!1}},lifetimes:{attached:function(){this.renderSearchFocus()},detached:function(){this.__renderTimer&&clearTimeout(this.__renderTimer)}},data:{},methods:{renderSearchFocus:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){var t=e.data.keyWord;t||(console.log("====>搜索词为空[".concat(t,"]")),e.setData({searchFocus:!0}))}),200)},bindFocus:function(){console.log("bindFocus"),this.data.isClose&&(this.triggerEvent("focus"),wx.hideKeyboard())},bindInput:function(e){var t=e.detail.value;console.log("输入搜索词",t),clearTimeout(""),this.__recordClearEvent||this.triggerEvent("key",{event:"search",value:t})},bindBlur:function(e){this.setData({searchFocus:!1})},bindConfirm:(0,t.default)((function(e){var t=this.data,r=t.keyWord,a=t.searchword;r?this.triggerEvent("search",r):this.triggerEvent("search",a)}),300),clearInput:(0,t.default)((function(){this.data.isClose?this.triggerEvent("clear"):(this.triggerEvent("clear"),this.recordClearFunc(),this.setData({searchFocus:!0}))}),300),searchCancel:(0,t.default)((function(){var e=getCurrentPages(),t=e[e.length-1].data,r=t.isSearching,a=t.searchEnd,i={};r||a||(i={argv:"middle"}),!r&&a&&(i={argv:"resultspage"}),"{}"!=JSON.stringify(i)&&getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_cancel_click",i),1!==e.length?wx.navigateBack():wx.reLaunch({url:"/pages/home/index"})}),300),recordClearFunc:function(){var e=this;this.__recordClearEvent=!0,setTimeout((function(){e.__recordClearEvent=!1}),200)}}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/search/index.js'});require("searchpackage/search/components/search/index.js");$gwx4_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_15 || [];
function gz$gwx4_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'series__info__params'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'isState']],[[2,'!=='],[[6],[[7],[3,'itemData']],[3,'dealer_minOriginalPrice']],[1,'暂无报价']]],[[2,'==='],[[7],[3,'typeSearch']],[1,'spec']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'isState']],[[2,'!=='],[[7],[3,'typeSearch']],[1,'spec']]],[[2,'!=='],[[6],[[7],[3,'itemData']],[3,'state']],[1,10]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'fctPrice']],[[2,'!=='],[[7],[3,'typeSearch']],[1,'spec']]],[[2,'!=='],[[6],[[7],[3,'itemData']],[3,'state']],[1,10]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'itemData']],[3,'isState']]],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'state']],[1,40]]],[[6],[[7],[3,'itemData']],[3,'secondminprice']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'state']],[1,10]]])
Z([[2,'==='],[[7],[3,'typeSearch']],[1,'spec']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'spec']],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'dealer_minOriginalPrice']],[1,'暂无报价']]])
Z([[2,'!=='],[[7],[3,'typeSearch']],[1,'spec']])
Z([3,'series__btn'])
Z([[2,'&&'],[[6],[[7],[3,'itemData']],[3,'isState']],[[2,'!=='],[[6],[[7],[3,'itemData']],[3,'state']],[1,10]]])
Z([[6],[[7],[3,'itemData']],[3,'isState']])
Z(z[4])
Z(z[4])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'spec']],[[2,'!'],[[6],[[7],[3,'itemData']],[3,'isState']]]],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'state']],[1,40]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'isState']],[[7],[3,'specLength']]],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']]])
Z([3,'stop'])
Z([[2,'||'],[[6],[[7],[3,'itemData']],[3,'seriesid']],[[6],[[7],[3,'itemData']],[3,'specid']]])
Z([1,true])
Z([[7],[3,'closeInquiryContent']])
Z([3,'xs_wxapp_9999999999_WXXCXZHSSJGYDBXFXJAN_0000_eGuEAP70'])
Z([[6],[[7],[3,'itemData']],[3,'seriesid']])
Z([[6],[[7],[3,'itemData']],[3,'specid']])
Z([1,1001])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_15=true;
var x=['./searchpackage/search/components/series-card/series-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_15_1()
var bKE=_n('view')
_rz(z,bKE,'class',0,e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,1,e,s,gg)){oLE.wxVkey=1
}
var xME=_v()
_(bKE,xME)
if(_oz(z,2,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(bKE,oNE)
if(_oz(z,3,e,s,gg)){oNE.wxVkey=1
}
var fOE=_v()
_(bKE,fOE)
if(_oz(z,4,e,s,gg)){fOE.wxVkey=1
}
var cPE=_v()
_(bKE,cPE)
if(_oz(z,5,e,s,gg)){cPE.wxVkey=1
}
var hQE=_v()
_(bKE,hQE)
if(_oz(z,6,e,s,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(bKE,oRE)
if(_oz(z,7,e,s,gg)){oRE.wxVkey=1
}
var cSE=_v()
_(bKE,cSE)
if(_oz(z,8,e,s,gg)){cSE.wxVkey=1
var lUE=_n('view')
_rz(z,lUE,'class',9,e,s,gg)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,10,e,s,gg)){aVE.wxVkey=1
}
var tWE=_v()
_(lUE,tWE)
if(_oz(z,11,e,s,gg)){tWE.wxVkey=1
}
var eXE=_v()
_(lUE,eXE)
if(_oz(z,12,e,s,gg)){eXE.wxVkey=1
}
var bYE=_v()
_(lUE,bYE)
if(_oz(z,13,e,s,gg)){bYE.wxVkey=1
}
aVE.wxXCkey=1
tWE.wxXCkey=1
eXE.wxXCkey=1
bYE.wxXCkey=1
_(cSE,lUE)
}
var oTE=_v()
_(bKE,oTE)
if(_oz(z,14,e,s,gg)){oTE.wxVkey=1
}
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
hQE.wxXCkey=1
oRE.wxXCkey=1
cSE.wxXCkey=1
oTE.wxXCkey=1
_(r,bKE)
var eJE=_v()
_(r,eJE)
if(_oz(z,15,e,s,gg)){eJE.wxVkey=1
var oZE=_n('view')
_rz(z,oZE,'catchtap',16,e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,17,e,s,gg)){x1E.wxVkey=1
var o2E=_mz(z,'footer-inquiry',['fixed',18,'isClosePop',1,'linkid',2,'seriesId',3,'specId',4,'zIndex',5],[],e,s,gg)
_(x1E,o2E)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
_(eJE,oZE)
}
eJE.wxXCkey=1
eJE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/series-card/series-card.wxml'] = [$gwx4_XC_15, './searchpackage/search/components/series-card/series-card.wxml'];else __wxAppCode__['searchpackage/search/components/series-card/series-card.wxml'] = $gwx4_XC_15( './searchpackage/search/components/series-card/series-card.wxml' );
	;__wxRoute = "searchpackage/search/components/series-card/series-card";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/series-card/series-card.js";define("searchpackage/search/components/series-card/series-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};var t={allSeriesBottom:"xs_wxapp_9999999999_WXXCXZHSSJGYDBXFXJAN_0000_eGuEAP70",allSeriesCardUsed:"4|127|1837|0|205500|304544",allSeriesCardYjhx:"4|127|1837|0|205503|304549",allSeriesCardCzcjj:"",allSeriesCardInquiry:"4|127|1837|0|205503|304547",allSeriesSpecList:"xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg",allSpecList:"4|127|1837|0|205503|304548",allSpecCardUsed:"4|127|1837|0|205503|304551",allSpecCardYjhx:"4|127|1837|0|205503|304550",zhaoCardSpecList:"4|127|1837|0|205501|304545"};Component({properties:{itemData:Object,typeSearch:String,specLength:Number},data:{},lifetimes:{attached:function(){var e=this.data,i=e.itemData,t=e.specLength,a=e.typeSearch;i.isState&&t&&"spec"!==a&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:"xs_wxapp_9999999999_WXXCXZHSSJGYDBXFXJAN_0000_eGuEAP70",seriesid:i.seriesid})}},methods:{chezhuTap:(0,i.default)((function(){var e=this.data.itemData.seriesid;this.triggerEvent("jump",{clickEvent:"search_seriescard_ownerprice_click",jumptype:2,jumpto:"/package2/pages/price/index?wherefrom=车系综述&seriesid=".concat(e),params:{linkType:"allSeriesCardCzcjj",seriesid:e}})}),300),yjhxTap:(0,i.default)((function(){var e=this.data,i=e.itemData.seriesid,a=e.typeSearch,s="";"series"===a&&(s="allSeriesCardYjhx"),"spec"===a&&(s="allSpecCardYjhx"),this.triggerEvent("jump",{clickEvent:"search_seriescard_ownerprice_click",jumptype:2,jumpto:"/package/tools/old-for-new/index?seriesId=".concat(i,"&linkid=").concat(t[s]),params:{seriesid:i,linkType:s}})}),300),inquiry:(0,i.default)((function(){var e=this.data.itemData,i=e.seriesid;e.isState&&(this.triggerEvent("inquiry",{seriesid:i,linkType:"allSeriesCardInquiry"}),getApp().AH_STAT.Event.stat("evt","click","search_zonghe_seriescard_modellist_cosult_click"))}),300),usedCarTap:(0,i.default)((function(){var e=this.data,i=e.itemData.seriesid,a=e.typeSearch,s="";"series"===a&&(s="allSeriesCardUsed"),"spec"===a&&(s="allSpecCardUsed"),this.triggerEvent("jump",{clickEvent:"",jumptype:2,jumpto:"/usedcar-package/pages/list/index?seriesid=".concat(i,"&linkid=").concat(t[s]),params:{linkType:s,seriesid:i}})}),300),toInquiry:(0,i.default)((function(){var e=this.data.itemData,i=e.seriesid;e.isState&&(getApp().AH_STAT.Event.stat("evt","click","search_complex_bottom_consult_click"),this.triggerEvent("inquiry",{seriesid:i,linkType:"allSeriesBottom"}))}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/series-card/series-card.js'});require("searchpackage/search/components/series-card/series-card.js");$gwx4_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_16 || [];
function gz$gwx4_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'typeSearch']],[1,'series']])
Z([3,'spec__item'])
Z([3,'spec__info'])
Z([3,'spec__title ellipsis2'])
Z([[2,'=='],[[6],[[7],[3,'itemdata']],[3,'state']],[1,40]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'itemdata']],[3,'state']],[1,0]],[[2,'=='],[[6],[[7],[3,'itemdata']],[3,'state']],[1,10]]])
Z([[2,'!=='],[[6],[[7],[3,'itemdata']],[3,'specprice']],[1,'暂无报价']])
Z([[2,'&&'],[[6],[[7],[3,'itemdata']],[3,'isState']],[[2,'!=='],[[6],[[7],[3,'itemdata']],[3,'linkType']],[1,'allSeriesUsedList']]])
Z([[2,'==='],[[7],[3,'typeSearch']],[1,'spec']])
Z([3,'spec__label__item'])
Z(z[3])
Z(z[4])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'itemdata']],[3,'state']],[1,10]],[[2,'=='],[[6],[[7],[3,'itemdata']],[3,'state']],[1,0]]])
Z([3,'spec__label__box'])
Z(z[6])
Z([[6],[[7],[3,'itemdata']],[3,'isState']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_16=true;
var x=['./searchpackage/search/components/spec-card/spec-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_16_1()
var c4E=_v()
_(r,c4E)
if(_oz(z,0,e,s,gg)){c4E.wxVkey=1
var o6E=_n('view')
_rz(z,o6E,'class',1,e,s,gg)
var o8E=_n('view')
_rz(z,o8E,'class',2,e,s,gg)
var a0E=_n('view')
_rz(z,a0E,'class',3,e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,4,e,s,gg)){tAF.wxVkey=1
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,5,e,s,gg)){eBF.wxVkey=1
}
tAF.wxXCkey=1
eBF.wxXCkey=1
_(o8E,a0E)
var l9E=_v()
_(o8E,l9E)
if(_oz(z,6,e,s,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
_(o6E,o8E)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,7,e,s,gg)){c7E.wxVkey=1
}
c7E.wxXCkey=1
_(c4E,o6E)
}
var h5E=_v()
_(r,h5E)
if(_oz(z,8,e,s,gg)){h5E.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',9,e,s,gg)
var oDF=_n('view')
_rz(z,oDF,'class',10,e,s,gg)
var xEF=_v()
_(oDF,xEF)
if(_oz(z,11,e,s,gg)){xEF.wxVkey=1
}
var oFF=_v()
_(oDF,oFF)
if(_oz(z,12,e,s,gg)){oFF.wxVkey=1
}
xEF.wxXCkey=1
oFF.wxXCkey=1
_(bCF,oDF)
var fGF=_n('view')
_rz(z,fGF,'class',13,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,14,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,15,e,s,gg)){hIF.wxVkey=1
}
cHF.wxXCkey=1
hIF.wxXCkey=1
_(bCF,fGF)
_(h5E,bCF)
}
c4E.wxXCkey=1
h5E.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/spec-card/spec-card.wxml'] = [$gwx4_XC_16, './searchpackage/search/components/spec-card/spec-card.wxml'];else __wxAppCode__['searchpackage/search/components/spec-card/spec-card.wxml'] = $gwx4_XC_16( './searchpackage/search/components/spec-card/spec-card.wxml' );
	;__wxRoute = "searchpackage/search/components/spec-card/spec-card";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/spec-card/spec-card.js";define("searchpackage/search/components/spec-card/spec-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce"))&&e.__esModule?e:{default:e};Component({properties:{itemdata:Object,typeSearch:String,index:Number},data:{},attached:function(){},detached:function(){},methods:{inquiry:(0,t.default)((function(){var e=this.data,t=e.itemdata,i=t.seriesid,s=t.id,a=t.isState,d=t.linkType,n=e.index;a&&(this.triggerEvent("inquiry",{seriesid:i,specid:s,position:n,linkType:d}),getApp().AH_STAT.Event.stat("evt","click","search_zonghe_seriescard_modellist_cosult_click"))}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/spec-card/spec-card.js'});require("searchpackage/search/components/spec-card/spec-card.js");$gwx4_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_17 || [];
function gz$gwx4_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[2,'?:'],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[[7],[3,'btnText']],[[7],[3,'btnText1']]])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'brand__fillter__box'])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'levelid']]]])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'brandid']]]])
Z([[6],[[7],[3,'fillterThree']],[3,'length']])
Z([3,'series__list'])
Z([[6],[[7],[3,'brandSeries']],[3,'isShow']])
Z([[2,'!'],[[6],[[7],[3,'brandSeries']],[3,'pageEnd']]])
Z([[6],[[7],[3,'brandSeries']],[3,'list']])
Z([3,'index'])
Z([3,'inquiryTap'])
Z([3,'jumpPageTap'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'filter'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'brandSeries']],[3,'pageLoading']]])
Z([3,'暂无结果，换个条件试试'])
Z([[2,'>'],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,3]])
Z([[6],[[7],[3,'brandSeries']],[3,'pageEnd']])
Z([3,'appInquiry'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_17=true;
var x=['./searchpackage/search/filter-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_17_1()
var cKF=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cKF)
var oLF=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLF)
var lMF=_n('view')
_rz(z,lMF,'hidden',6,e,s,gg)
var aNF=_n('view')
_rz(z,aNF,'class',7,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,8,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,9,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(aNF,bQF)
if(_oz(z,10,e,s,gg)){bQF.wxVkey=1
}
tOF.wxXCkey=1
ePF.wxXCkey=1
bQF.wxXCkey=1
_(lMF,aNF)
var oRF=_n('view')
_rz(z,oRF,'class',11,e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,12,e,s,gg)){xSF.wxVkey=1
var cVF=_n('app-network')
_rz(z,cVF,'networkAwait',13,e,s,gg)
_(xSF,cVF)
}
var hWF=_v()
_(oRF,hWF)
var oXF=function(oZF,cYF,l1F,gg){
var t3F=_mz(z,'brand-series',['bind:inquiry',16,'bind:jump',1,'index',2,'itemdata',3,'pageKey',4],[],oZF,cYF,gg)
_(l1F,t3F)
return l1F
}
hWF.wxXCkey=4
_2z(z,14,oXF,e,s,gg,hWF,'item','index','index')
var oTF=_v()
_(oRF,oTF)
if(_oz(z,21,e,s,gg)){oTF.wxVkey=1
var e4F=_n('list-nodata')
_rz(z,e4F,'text',22,e,s,gg)
_(oTF,e4F)
}
var fUF=_v()
_(oRF,fUF)
if(_oz(z,23,e,s,gg)){fUF.wxVkey=1
var b5F=_n('list-loading')
_rz(z,b5F,'isEnd',24,e,s,gg)
_(fUF,b5F)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
fUF.wxXCkey=1
fUF.wxXCkey=3
_(lMF,oRF)
_(r,lMF)
var o6F=_mz(z,'app-inquiry',['id',25,'safeArea',1],[],e,s,gg)
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/filter-series/index.wxml'] = [$gwx4_XC_17, './searchpackage/search/filter-series/index.wxml'];else __wxAppCode__['searchpackage/search/filter-series/index.wxml'] = $gwx4_XC_17( './searchpackage/search/filter-series/index.wxml' );
	;__wxRoute = "searchpackage/search/filter-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/filter-series/index.js";define("searchpackage/search/filter-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),i=d(require("../../../utils/cache/cacheutil.js")),l=d(require("../../../utils/debounce")),s=d(require("../../../utils/util.js")),o=require("../helper/hannelParam");function d(e){return e&&e.__esModule?e:{default:e}}var c={allBrandSeriesList:"4|127|1837|0|205503|304575",allBrandSeriesUsedList:"4|127|1837|0|205502|304574"},u=[];Page({data:{brandSeries:{list:[],count:0,pageEnd:!1,pageIndex:0,pageSize:10,isShow:!1,pageLoading:!1},networkAwait:!0,networkFailed:!1,isOnload:!1},onLoad:function(e){var t=this,r=e.keyWord,a=e.brandId;this.setData({keyWord:r||"",brandId:a||0,isOnload:!0},(function(){t.getBaseData()}))},onReady:function(){},onShow:function(){var e=this,t=this.data,i=t.selectFilter,l=t.selectedBrand;i&&i.paramsChild.length&&JSON.stringify(i.paramsChild)!==JSON.stringify(u)&&(this.setData(n(n({},i),{},{"brandSeries.list":[],"brandSeries.count":0,"brandSeries.isShow":!0,"brandSeries.pageEnd":!1,"brandSeries.pageLoading":!1}),a(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=i.paramsChild,t.next=3,e.getFilterBrand();case 3:case"end":return t.stop()}}),t)})))),this.data.selectFilter=null),l&&l.brandid&&(this.setData({selectBrand:l},(function(){(0,o.buryingPointEventClick)(o.eventClick.brand.brand,{argv:l.brandname}),e.filterBrandLoad()})),this.data.selectedBrand={})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getFilterBrand(1)},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.onLoad(n({},this.options)))},getBaseData:function(){var e=this;return a(r().mark((function t(){var a,l,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.keyWord,t.prev=1,t.next=4,i.default.get(i.default.SearchFilter);case 4:(l=t.sent).fillterOne.type||(l.fillterOne.map((function(e){"销量"===e.name&&(e.name="销量高"),"价格降序"===e.name&&(e.name="价格低"),"价格升序"===e.name&&(e.name="价格高")})),l.fillterOne={data:l.fillterOne,name:"排序",type:"sort"}),l.fillterPrice&&!l||(l.fillterPrice=l.fillterData.filter((function(e){return"price"===e.type&&"价格排序"===e.name}))[0]||[],s=[],l.fillterPrice.data.map((function(e){e.name===a&&(e.isChecked=!0,s=e)})),l.paramsChild=(0,o.hannelSelectParams)(l.fillterPrice.type,s,!1,[],0,JSON.parse(JSON.stringify(l.paramsChild)),!0)),u=l.paramsChild,e.setData(n({},l),(function(){e.getFilterBrand()})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0);case 14:case"end":return t.stop()}}),t,null,[[1,11]])})))()},filterBrandLoad:function(){var e=this.data,t=e.selectBrand,r=e.fillterTwo,a=r.data.map((function(e){return e.isChecked=!1,e})).filter((function(e){return e.name!==t.brandname})).filter((function(e,t){return t<9}));a.push({type:"more",logo:"https://z.autoimg.cn/miniprogram_service/wxapp/search/filter_grey_right.png",name:"全部",seriescount:0,children:null,isChecked:!1});var n={type:t.brandid,logo:t.logo,name:t.brandname,seriescount:0,children:null,isChecked:!0};a.unshift(n),r.data=a,this.hannelParams(r.type,n,!1),this.setData({fillterTwo:r,brandScrollLeft:0})},hannelParams:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];u=(u.length,(0,o.hannelSelectParams)(e,t,r,[],0,u,!0)),this.getFilterBrand()},filterMoreTap:(0,l.default)((function(){var e=this.data,t=e.fillterOne,r=e.fillterTwo,a=e.fillterThree,n=e.fillterData,l=e.fillterPrice,s=e.keyWord,d=e.brandId,c=e.filterParams;i.default.put(i.default.SearchFilter,{fillterOne:t,fillterTwo:r,fillterThree:a,fillterData:n,paramsChild:u,fillterPrice:l,filterParams:c},-1),wx.navigateTo({url:"/searchpackage/search/filter/index?keyWord=".concat(s,"&brandId=").concat(d)}),(0,o.buryingPointEventClick)(o.eventClick.brand.moreFilter)}),300),getFilterBrand:function(){var e=arguments,n=this;return a(r().mark((function i(){var l,s,d,c,p,h,f,b,g,k,m,v,S;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(l=e.length>0&&void 0!==e[0]?e[0]:0,s=n.data,d=s.keyWord,c=s.filterParams,p=s.brandSeries,h=p.list,f=p.pageEnd,b=p.pageIndex,g=p.pageSize,k=p.count,0===l&&(b=0,h=[],f=!1),!f){i.next=6;break}return console.log("已经到底"),i.abrupt("return");case 6:return i.prev=6,m=(0,o.hannelParamsObject)(u),i.next=10,(0,o.getBrandCondition)(d,c,m,h.length,g);case 10:if(v=i.sent,0!==(S=v.brandSeries).list.length){i.next=14;break}throw S;case 14:n.setData({"brandSeries.list":[].concat(t(h),t(S.list)),"brandSeries.count":S.count,"brandSeries.pageIndex":b+1,"brandSeries.pageEnd":0===S.list.length,btnText:"共".concat(S.count,"个车系"),"brandSeries.pageLoading":!0,"brandSeries.isShow":!1,networkAwait:!1,networkFailed:!1,isOnload:!1},a(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n.openObserveResultCard();case 1:case"end":return e.stop()}}),e)})))),i.next=23;break;case 17:i.prev=17,i.t0=i.catch(6),console.error(i.t0),h.length||wx.showToast({title:"未找到符合条件的车系，再看看吧",icon:"none",duration:2e3}),n.setData({"brandSeries.list":h,"brandSeries.count":k,btnText:"共".concat(k,"个车系"),btnText1:"未找到符合条件的车系","brandSeries.pageEnd":!0,"brandSeries.pageLoading":!0,"brandSeries.isShow":!1}),n.data.isOnload&&n.setData({networkAwait:!1,networkFailed:!0});case 23:case"end":return i.stop()}}),i,null,[[6,17]])})))()},openObserveResultCard:function(){this.__observerResult=this.createIntersectionObserver({observeAll:!0}),this.__observerResult.relativeToViewport({bottom:10}).observe(".search-result",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,r=t.item,a=t.index;if(["allBrandSeriesUsedList"].includes(r.linkType))return;if(!r.isState)return;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:c[r.linkType],seriesid:r.seriesid,position:a||0})}}))},jumpPageTap:(0,l.default)((function(e){var t=e.type;if("tap"!==t){if("jump"===t){var r=e.detail,a=e.detail,i=a.clickEvent,l=a.clickExt,o=a.params;o&&o.linkType&&(o.linkid=c[o.linkType],delete o.linkType,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",n({},o))),s.default.sweetJumpToNext(r),i&&getApp().ah_stat().Event.stat("evt","click",i,l||"")}}else{var d=e.currentTarget.dataset.item,u=d.url;d.title;swan.navigateTo({url:u})}}),300),inquiryTap:(0,l.default)((function(e){var t=e.detail;t.linkType&&(t.linkid=c[t.linkType],delete t.linkType),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",n({},t)),getApp().inquiry(n({},t))}),300),filterLabelTap:(0,l.default)((function(t){var r=this,a=t.currentTarget.dataset,i=a.list,l=a.item,s=a.type,d=a.listname;"sort"===s&&(0,o.buryingPointEventClick)(l.clickEvent),"levelid"===s&&(0,o.buryingPointEventClick)(o.eventClick.brand.level),"brandid"===s&&(0,o.buryingPointEventClick)(o.eventClick.brand.brand,{argv:l.name}),"sort"===s&&l.isChecked||("more"!==l.type?(i.data.map((function(e,t){e.isChecked=!1,l.isChecked||l.name===e.name&&l.type===e.type&&(e.isChecked=!e.isChecked)})),this.setData(e(e(e(e(e(e({},d,n({},i)),"brandSeries.isShow",!0),"brandSeries.list",[]),"brandSeries.count",0),"brandSeries.pageEnd",!1),"brandSeries.pageLoading",!1),(function(){r.hannelParams(s,l.isChecked?{}:l,!1)}))):wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=brand"}))}),300)});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/filter-series/index.js'});require("searchpackage/search/filter-series/index.js");$gwx4_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_18 || [];
function gz$gwx4_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'筛选'])
Z([[6],[[7],[3,'_paramsChild']],[3,'length']])
Z([[7],[3,'_paramsChild']])
Z([3,'index'])
Z([[6],[[6],[[7],[3,'item']],[3,'selectPrams']],[3,'length']])
Z([3,'k'])
Z([3,'e'])
Z([[6],[[7],[3,'item']],[3,'selectPrams']])
Z(z[7])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'e']],[3,'children']]],[[2,'==='],[[6],[[6],[[7],[3,'e']],[3,'children']],[3,'length']],[[6],[[7],[3,'e']],[3,'isCheckedNums']]]])
Z([[2,'&&'],[[6],[[7],[3,'e']],[3,'children']],[[2,'!=='],[[6],[[6],[[7],[3,'e']],[3,'children']],[3,'length']],[[6],[[7],[3,'e']],[3,'isCheckedNums']]]])
Z([3,'i'])
Z([3,'val'])
Z([[6],[[7],[3,'e']],[3,'children']])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'val']],[3,'name']],[1,'全部']],[[6],[[7],[3,'val']],[3,'isCheckbox']]],[[6],[[7],[3,'e']],[3,'isChecked']]])
Z([3,'scrollViewScroll'])
Z([3,'scroll__view'])
Z([[7],[3,'boxTop']])
Z([[7],[3,'filter']])
Z(z[5])
Z([3,'idx'])
Z([3,'el'])
Z([[6],[[7],[3,'item']],[3,'childs']])
Z(z[23])
Z([3,'temp__box'])
Z([[2,'!=='],[[6],[[7],[3,'el']],[3,'type']],[1,'levelid']])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'el']],[3,'data']])
Z(z[7])
Z([3,'labelTap'])
Z([a,[3,'param__item '],[[2,'?:'],[[6],[[7],[3,'e']],[3,'isChecked']],[1,'color2 label_bg'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'idx']])
Z([[7],[3,'el']])
Z([[7],[3,'k']])
Z([[7],[3,'e']])
Z([[6],[[6],[[7],[3,'e']],[3,'children']],[3,'length']])
Z([[2,'==='],[[6],[[7],[3,'el']],[3,'type']],[1,'levelid']])
Z([3,'selectMoreLabelTap'])
Z([[7],[3,'childs']])
Z([3,'popFilterId'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_18=true;
var x=['./searchpackage/search/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_18_1()
var f9F=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,f9F)
var o8F=_v()
_(r,o8F)
if(_oz(z,3,e,s,gg)){o8F.wxVkey=1
var c0F=_v()
_(o8F,c0F)
var hAG=function(cCG,oBG,oDG,gg){
var aFG=_v()
_(oDG,aFG)
if(_oz(z,6,cCG,oBG,gg)){aFG.wxVkey=1
var tGG=_v()
_(aFG,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_v()
_(xKG,fMG)
if(_oz(z,11,oJG,bIG,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
if(_oz(z,12,oJG,bIG,gg)){cNG.wxVkey=1
var hOG=_v()
_(cNG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_v()
_(lSG,tUG)
if(_oz(z,17,oRG,cQG,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
return lSG
}
hOG.wxXCkey=2
_2z(z,15,oPG,oJG,bIG,gg,hOG,'val','i','i')
}
fMG.wxXCkey=1
cNG.wxXCkey=1
return xKG
}
tGG.wxXCkey=2
_2z(z,9,eHG,cCG,oBG,gg,tGG,'e','k','k')
}
aFG.wxXCkey=1
return oDG
}
c0F.wxXCkey=2
_2z(z,4,hAG,e,s,gg,c0F,'item','index','index')
}
var eVG=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',18,'class',1,'scrollTop',2],[],e,s,gg)
var bWG=_v()
_(eVG,bWG)
var oXG=function(oZG,xYG,f1G,gg){
var h3G=_v()
_(f1G,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_n('view')
_rz(z,t9G,'class',27,o6G,c5G,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,28,o6G,c5G,gg)){e0G.wxVkey=1
var oBH=_v()
_(e0G,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_mz(z,'view',['bindtap',33,'class',1,'data-fgindex',2,'data-fgitem',3,'data-findex',4,'data-fitem',5,'data-index',6,'data-item',7],[],fEH,oDH,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,41,fEH,oDH,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=2
_2z(z,31,xCH,o6G,c5G,gg,oBH,'e','k','k')
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,42,o6G,c5G,gg)){bAH.wxVkey=1
}
e0G.wxXCkey=1
bAH.wxXCkey=1
_(l7G,t9G)
return l7G
}
h3G.wxXCkey=2
_2z(z,25,o4G,oZG,xYG,gg,h3G,'el','idx','idx')
return f1G
}
bWG.wxXCkey=2
_2z(z,21,oXG,e,s,gg,bWG,'item','index','index')
_(r,eVG)
var oJH=_mz(z,'pop-filter',['bind:select',43,'childs',1,'id',2],[],e,s,gg)
_(r,oJH)
o8F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/filter/index.wxml'] = [$gwx4_XC_18, './searchpackage/search/filter/index.wxml'];else __wxAppCode__['searchpackage/search/filter/index.wxml'] = $gwx4_XC_18( './searchpackage/search/filter/index.wxml' );
	;__wxRoute = "searchpackage/search/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/filter/index.js";define("searchpackage/search/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Objectvalues");require("../../../@babel/runtime/helpers/createForOfIteratorHelper");require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=l(require("../../../utils/cache/cacheutil.js")),a=l(require("../../../utils/debounce")),c=require("../helper/hannelParam");function l(e){return e&&e.__esModule?e:{default:e}}function s(e,t){return(e.filter((function(e){return"brandid"===e.type})).length?t.filter((function(e){return e.isCheckbox||"levelid"===e.type})):t.filter((function(e){return e.isCheckbox}))).map((function(t){var r=[];t.selectPrams.type&&(r=[t.selectPrams]),t.selectPrams.length&&(r=t.selectPrams),r.map((function(r){e.map((function(e){t.type===e.type&&e.data.map((function(e){e.name===r.name&&(e.isChecked=!0,e.children&&e.children.length&&(e.children.map((function(e){r.children.map((function(t){t.type===e.type&&t.isCheckbox&&t.isChecked&&(e.isCheckbox=!0,e.isChecked=!0)}))})),r.children.filter((function(e){return e.isCheckbox||e.isChecked})).length||(e.isChecked=!1),e.children.filter((function(e){return"全部"===e.name})).length&&(e.isCheckedNums=e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length)))}))}))}))})),e}function u(e){return[e].reduce((function(e,t){var r=Object.keys(t),n=Object.values(t).join(",");return e[r]=n,e}),{})}Page({data:{filter:[{name:"基本参数",checked:!0,childs:[]},{name:"车身参数",checked:!1,childs:[]},{name:"动力参数",checked:!1,childs:[]}],brandSeries:{list:[],count:0},childs:[],boxTop:0,btnText:"正在加载中..."},onLoad:function(e){var t=this;return n(r().mark((function n(){var a,c,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.keyWord,c=e.brandId,r.next=3,i.default.get(i.default.SearchFilter);case 3:l=r.sent,t.setData({keyWord:a||"",brandId:c||0,_filterData:l.fillterData,initParamsChilds:l.paramsChild},(function(){t.getBaseData()}));case 5:case"end":return r.stop()}}),n)})))()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},scrollViewScroll:function(e){for(var t=e.detail.scrollTop,r=this.data.filter,n=0,i=r.map((function(e){return e.top})),a=0;a<=i.length&&(n=a?a-1:a,!(t<i[a]));a++);r.map((function(e,t){e.checked=!1,t===n&&(e.checked=!0)})),this.setData({filter:r})},getBaseData:function(){var e=this;return n(r().mark((function n(){var a,c,l,u,f;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return a=e.data.filter,r.prev=1,r.next=4,i.default.get(i.default.SearchFilter);case 4:(c=r.sent).fillterData=s(c.fillterData,c.paramsChild),l=c.fillterData.filter((function(e){return"-1"==["default","sale","price","-price"].indexOf(e.type)})),u=c.fillterData.filter((function(e){return"brandid"===e.type})),f=["place","country"],u.length&&u[0].data.length>2&&f.unshift("levelid"),a[0].childs=l.filter((function(e){return"-1"!=f.indexOf(e.type)})),a[1].childs=l.filter((function(e){return"-1"!=["length","struct","seats"].indexOf(e.type)})),a[2].childs=l.filter((function(e){return"-1"!=["transmission","energy","displacement","endurancemileage","chargetime","cylinder"].indexOf(e.type)})),e.setData(t(t({},c),{},{filter:a}),(function(){e.hannelFilterParams(),e.getFilterBrand(),e.getParamsTop()})),r.next=19;break;case 16:r.prev=16,r.t0=r.catch(1),console.error(r.t0);case 19:case"end":return r.stop()}}),n,null,[[1,16]])})))()},getParamsTop:function(){var e=this,t=this.data.filter;try{wx.createSelectorQuery().in(this).selectAll(".temp__title").boundingClientRect((function(r){t.map((function(e,t){e.top=0===t?0:r[t].top-100})),e.setData({filter:t})})).exec()}catch(e){console.error(e)}},getFilterBrand:function(){var e=this;return n(r().mark((function t(){var n,i,a,l,s,u,f;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.paramsChild,a=n.keyWord,l=n.filterParams,t.prev=1,e.setData({btnText:"正在筛选中..."}),s=(0,c.hannelParamsObject)(i),t.next=6,(0,c.getBrandCondition)(a,l,s);case 6:if(u=t.sent,0!==(f=u.brandSeries).list.length){t.next=10;break}throw f;case 10:e.setData({"brandSeries.count":f.count,btnText:"共".concat(f.count,"个车系")}),t.next=18;break;case 13:t.prev=13,t.t0=t.catch(1),console.error(t.t0),wx.showToast({title:"未找到符合条件的车系，再看看吧",icon:"none",duration:2e3}),e.setData({"brandSeries.count":0,btnText:"未找到符合条件的车系"});case 18:case"end":return t.stop()}}),t,null,[[1,13]])})))()},filterColumnTap:(0,a.default)((function(e){var t=e.currentTarget.dataset.item,r=this.data.filter;t.checked||(r.map((function(e){e.checked=!1,e.name===t.name&&(e.checked=!t.checked)})),this.setData({filter:r,boxTop:t.top}))}),300),labelTap:(0,a.default)((function(e){var i=this,a=e.currentTarget.dataset,l=a.fgindex,s=a.fgitem,u=a.findex,f=(a.fitem,a.item),h=a.index,o=this.data,d=o.filter,p=o.paramsChild,m=!0;if(f.children)this.setData({childs:t(t({},s),{},{fgindex:l,findex:u,index:h})},(function(){i.selectComponent("#popFilterId").showClick()}));else{"levelid"===s.childs[u].type?(m=!1,s.childs[u].data.map((function(e){e.isChecked=!1,e.isCheckbox=!1,f.isChecked||e.name===f.name&&(e.isChecked=!e.isChecked,e.isCheckbox=!e.isCheckbox)}))):s.childs[u].data.map((function(e){e.name===f.name&&(e.children&&null!==e.children||(e.isChecked=!e.isChecked,e.isCheckbox=e.isChecked))})),d[l]=s;var k=s.childs[u],C=k.data.filter((function(e){return e.isChecked}));C.length?C.map((function(e){p=(0,c.hannelSelectParams)(k.type,e,m,[k],0,JSON.parse(JSON.stringify(p)),!0)})):p=(0,c.hannelSelectParams)(k.type,{},m,[k],0,JSON.parse(JSON.stringify(p)),!0),this.setData({filter:d,paramsChild:p},n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.getFilterBrand();case 2:i.hannelFilterParams();case 3:case"end":return e.stop()}}),e)}))))}}),300),delTap:(0,a.default)((function(t){var a=this,c=t.currentTarget.dataset,l=c.index,s=c.fitem,f=(c.item,c.son),h=c.children,o=c.childidx,d=this.data,p=d.paramsChild,m=d.fillterOne,k=d.fillterTwo,C=d.fillterThree,x=(d.fillterData,d.fillterPrice),g=d._filterData,b=0;if(p.map((function(e,t){e.type===s.type&&(b=t)})),l=b,h&&h.length){h[o].isCheckbox=!1,h[o].isChecked=!1,p[l].selectPrams[f].children=h;var y=p[l].selectPrams[f].children.filter((function(e){return e.isChecked||e.isCheckbox})).map((function(e){return e.type})),P=p[l].selectPrams.filter((function(e){return e.isCheckbox||e.isChecked})).map((function(e){return e.type}));if(y.length){p[l].selectPrams.map((function(e){e.children&&e.children.length&&e.children.length!==e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length&&(P=P.filter((function(t){if(e.type!==t)return t})))}));var v;v=[].concat(e(P),[y]);var D={};D[p[l].type]=v,p[l].data=u(D)}if(!y.length){p[l].selectPrams[f].isCheckbox=!1,p[l].selectPrams[f].isChecked=!1,p[l].selectPrams.splice(f,1);var T=p[l].selectPrams.filter((function(e){return e.isCheckbox||e.isChecked})).map((function(e){return e.type}));if(T.length){var w={};w[p[l].type]=T,p[l].data=u(w)}else p.splice(l,1)}}else if(s.selectPrams.type&&p.splice(l,1),s.selectPrams.length){p[l].selectPrams.map((function(e){return e.type}));var S=[];p[l].selectPrams.splice(f,1),p[l].selectPrams.map((function(e){e.children&&e.children.length&&(S=e.children.map((function(e){if(e.isCheckbox&&e.isChecked)return e.type})))}));var O=S.filter((function(e){return e})),F=p[l].selectPrams.map((function(e){return e.type}));p[l].selectPrams.map((function(e){e.children&&e.children.length&&e.children.length!==e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length&&(F=F.filter((function(t){if(e.type!==t)return t})))}));var B=[].concat(e(F),e(O)),q={};q[p[l].type]=B,p[l].data=u(q),p[l].selectPrams.filter((function(e){return e.isCheckbox||e.isChecked})).length||p.splice(l,1)}var N=p.filter((function(e){return e.selectPrams.type||e.selectPrams.length>0}));i.default.put(i.default.SearchFilter,{fillterOne:m,fillterTwo:k,fillterThree:C,fillterData:g,paramsChild:N,fillterPrice:x},-1),this.setData({paramsChild:N},n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getBaseData();case 2:case"end":return e.stop()}}),e)}))))}),300),clearTap:(0,a.default)((function(){var e=this,t=this.data,a=t.fillterOne,c=t.fillterTwo,l=t.fillterThree,s=(t.fillterData,t.fillterPrice),u=t._filterData,f=t.initParamsChilds,h=["sort",c.type];s&&"price"===s.type&&h.push(s.type);var o=f.filter((function(e){return h.includes(e.type)}));i.default.put(i.default.SearchFilter,{fillterOne:a,fillterTwo:c,fillterThree:l,fillterData:u,paramsChild:o,fillterPrice:s},-1),this.setData({paramsChild:[]},n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getBaseData();case 2:case"end":return t.stop()}}),t)}))))}),300),selectMoreLabelTap:(0,a.default)((function(e){var t=this,i=e.detail,a=i.fgindex,l=i.findex,s=(i.index,i.name),u=i.childs,f=i.checked,h=this.data,o=h.filter,d=h.paramsChild;o[a]={name:s,childs:u,checked:f};var p=u[l],m=p.data.filter((function(e){return e.isChecked}));m.length?m.map((function(e){d=(0,c.hannelSelectParams)(p.type,e,!0,[p],0,JSON.parse(JSON.stringify(d)),!0)})):d=(0,c.hannelSelectParams)(p.type,{},!0,[p],0,JSON.parse(JSON.stringify(d)),!0),this.setData({filter:o,paramsChild:d},n(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getFilterBrand();case 2:t.hannelFilterParams();case 3:case"end":return e.stop()}}),e)}))))}),300),pageJumpSearch:(0,a.default)((function(){var e=this.data,t=e.fillterOne,r=e.fillterTwo,n=e.fillterThree,a=(e.fillterData,e.fillterPrice),c=e._filterData,l=e.paramsChild,s=l.filter((function(e){return e.isCheckbox})).map((function(e){return e.type})),u=n.filter((function(e){return!s.includes(e.type)})).map((function(e){return e.type})),f=l.filter((function(e){return e.isCheckbox})).map((function(e){var t=[];return e.selectPrams.type&&(t=[e.selectPrams]),e.selectPrams.length&&(t=e.selectPrams),t})),h=[];f.length&&(h=f.reduce((function(e,t){return e.concat(t)}))),n.map((function(e){s.includes(e.type)&&(e.data.map((function(e){e.isCheckbox=!1,e.isChecked=!1,h.map((function(t){t.name===e.name&&(e.isCheckbox=!0,e.isChecked=!0)}))})),e.isChecked=!0,e.isCheckbox=!0,e.typeIcon="down"),u.includes(e.type)&&(e.data.map((function(e){e.isCheckbox=!1,e.isChecked=!1})),e.isChecked=!1,e.isCheckbox=!1,e.typeIcon="down")}));var o=getCurrentPages(),d=o[o.length-2];"searchpackage/search/result/index"===d.route&&d.setData({selectFilter:{fillterThree:n,paramsChild:l}}),"searchpackage/search/filter-series/index"===d.route&&d.setData({selectFilter:{paramsChild:l}}),i.default.put(i.default.SearchFilter,{fillterOne:t,fillterTwo:r,fillterThree:n,fillterData:c,paramsChild:l,fillterPrice:a},-1),wx.navigateBack({delta:1})}),300),hannelFilterParams:function(){var e=this.data,t=e.paramsChild,r=e.filter.map((function(e){return e.childs})).reduce((function(e,t){return e.concat(t)})).filter((function(e){return"levelid"===e.type})),n=t.filter((function(e){return"levelid"===e.type})),i=(r.length&&n.length?t.filter((function(e){return e.isCheckbox||"levelid"===e.type})):t.filter((function(e){return e.isCheckbox}))).map((function(e){return e.selectPrams.type&&(e.selectPrams=[e.selectPrams]),e.selectPrams.map((function(e){e.children&&e.children.length&&(e.children.filter((function(e){return"全部"===e.name})).length&&(e.isCheckedNums=e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length))})),e}));this.setData({_paramsChild:i})}});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/filter/index.js'});require("searchpackage/search/filter/index.js");$gwx4_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_19 || [];
function gz$gwx4_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'homeTap'])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearResult'])
Z([3,'getKeyWord'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'keyword']])
Z([[7],[3,'isSearching']])
Z([[7],[3,'searchFocus']])
Z([[7],[3,'searchword']])
Z([[7],[3,'sugList']])
Z([3,'container'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]],[1,'margin-top:0;'],[1,'']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[6])
Z([[7],[3,'cityInfo']])
Z(z[8])
Z([[2,'&&'],[[7],[3,'isSearching']],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[12])
Z([3,'privacySetting'])
Z([3,'appInquiry'])
Z([1,false])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_19=true;
var x=['./searchpackage/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_19_1()
var aLH=_mz(z,'app-navigation',['back',0,'bind:home',1,'home',1,'title',2],[],e,s,gg)
_(r,aLH)
var tMH=_mz(z,'searchheader',['bind:clear',4,'bind:key',1,'bind:search',2,'id',3,'keyWord',4,'searchStatus',5,'searchFocus',6,'searchword',7,'sugList',8],[],e,s,gg)
_(r,tMH)
var eNH=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,15,e,s,gg)){bOH.wxVkey=1
var xQH=_mz(z,'s-before',['bind:search',16,'cityInfo',1,'keyWord',2],[],e,s,gg)
_(bOH,xQH)
}
var oPH=_v()
_(eNH,oPH)
if(_oz(z,19,e,s,gg)){oPH.wxVkey=1
var oRH=_mz(z,'s-ing',['bind:key',20,'bind:search',1,'keyWord',2,'subList',3],[],e,s,gg)
_(oPH,oRH)
}
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,eNH)
var fSH=_n('app-privacy-setting')
_rz(z,fSH,'id',24,e,s,gg)
_(r,fSH)
var cTH=_mz(z,'app-inquiry',['scrollPage',-1,'id',25,'safeArea',1,'zIndex',2],[],e,s,gg)
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/index.wxml'] = [$gwx4_XC_19, './searchpackage/search/index.wxml'];else __wxAppCode__['searchpackage/search/index.wxml'] = $gwx4_XC_19( './searchpackage/search/index.wxml' );
	;__wxRoute = "searchpackage/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/index.js";define("searchpackage/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=o(require("../../service/location")),s=o(require("../../utils/util.js")),n=o(require("../../utils/debounce")),i=o(require("../../requests/request.js")),c=o(require("../../utils/throttle"));function o(e){return e&&e.__esModule?e:{default:e}}Page({data:{keyword:"",isSearching:!1,searchEnd:!1,cityInfo:[],pcmxImpressUrls:[],sugList:[],searchFocus:!1},onLoad:function(e){this.getLocationData(),this.setData({searchword:e.searchword})},onReady:function(){},onShow:function(){var e=this.data,t=e.selectFilter,r=e.selectedBrand,s=e._keyWord;""===s?(this.setData({searchFocus:!0}),this.clearResult(),this.data._keyWord=void 0):s&&(this.setData({searchFocus:!0}),this.getKeyWord({detail:{event:"search",value:s}}),this.data._keyWord=void 0),t&&t.fillterThree&&t.fillterThree.length&&(this.setData(a({},t)),this.data.selectFilter=[]),r&&r.brandid&&(this.setData({selectBrand:r}),this.data.selectedBrand={}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_pv",this.options),getApp().ah_stat().pvBegin("view/search/index")},onHide:function(){getApp().ah_stat().pvEnd("view/search/index")},onUnload:function(){this.backTap(),getApp().ah_stat().pvEnd("view/search/index"),this.__searchBefore.onUnload()},onPullDownRefresh:function(){},onShareTimeline:function(){var e=this.options,t=this.data,r=t.isSearching,n=t.searchEnd,i=t.keyword,c=t.searchType;return{imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",title:!r&&n?"汽车之家-找车就来汽车之家，一定有你想要的":"汽车之家-搜一搜，一定有你想看的呦!",query:s.default.setQueryParam(a(a({},e),{},{key:i,searchType:c})).replace("?","")}},onShareAppMessage:function(){var e=this.data,t=e.keyword,a=e.searchType;return getApp().globalShareAction({title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",desc:"搜索您要找的车",path:"/searchpackage/search/index?keyword=".concat(t,"&searchType=").concat(a)})},backTap:(0,n.default)((function(){var e=this.data,t=e.isSearching,a=e.searchEnd;if(console.log("--back--"),!t||a){var r={};t||a||(r={argv:"middle"}),!t&&a&&(r={argv:"resultspage"}),getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_return_click",r)}}),200),homeTap:(0,n.default)((function(){var e=this.data,t=e.isSearching,a=e.searchEnd;if((!t||a)&&(t||!a)){var r={};t||a||(r={argv:"middle"}),getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_backhome_click",r)}}),200),getLocationData:function(){var a=this;return t(e().mark((function t(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.default.getArea();case 2:s=e.sent,a.setData({cityInfo:s});case 4:case"end":return e.stop()}}),t)})))()},getKeyWord:function(e){var t=e.detail,a=t.event,r=t.value;if(!this.__isSearchIng){var s=r.replace(/(^\s*)|(\s*$)/g,""),n={};"search"===a&&(console.log("value",r),console.log("contents",s),console.log("contents.length",s.length>0),n={isSearching:s.length>0,searchEnd:!1}),this.getSubData(r,n)}},clearResult:function(e){this.setData({keyword:"",isSearching:!1,searchEnd:!1})},getKeyReasult:function(e){var t=this,a=e.detail;this.__isSearchIng||(this.__isSearchIng=!0,a&&0!==a.trim().length?(this.selectComponent("#searchId").recordClearFunc(),this.setData({keyword:a,isSearching:!1,searchEnd:!0},(function(){wx.pageScrollTo({scrollTop:0,duration:0}),setTimeout((function(){t.__isSearchIng=!1}),200),wx.navigateTo({url:"/searchpackage/search/result/index?keyWord=".concat(encodeURIComponent(t.data.keyword))})}))):setTimeout((function(){t.__isSearchIng=!1}),200))},currentSearchType:function(e){var t=e.detail;this.setData({searchType:t})},getSubData:(0,c.default)(function(){var r=t(e().mark((function t(r,s){var n,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getSugListByKeyword({data:{_appid:"m",q:r,count:10,uid:getApp().globalData.openid}});case 3:if(n=e.sent,(c=n.result.data)&&c.forEach((function(e){e.jumpSmallurl=e.jumpSmallurl.replace("/view/series/index","/car-package/pages/series/index")})),s=a(a({},s),{},{sugList:c}),this.data.keyword=r,this.selectComponent("#searchId").data.keyWord=r,c.length||this.data.sugList.length){e.next=12;break}return this.setData(a(a({},s),{},{isSearching:!1,searchEnd:!1})),e.abrupt("return");case 12:if(c.length){e.next=15;break}return this.setData(a(a({},s),{},{isSearching:!1,searchEnd:!1})),e.abrupt("return");case 15:if(s.isSearching||this.data.isSearching){e.next=17;break}return e.abrupt("return");case 17:this.setData(s),e.next=23;break;case 20:e.prev=20,e.t0=e.catch(0),console.error(e.t0);case 23:case"end":return e.stop()}}),t,this,[[0,20]])})));return function(e,t){return r.apply(this,arguments)}}(),200)});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/index.js'});require("searchpackage/search/index.js");$gwx4_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_20 || [];
function gz$gwx4_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'backTap'])
Z([3,'homeTap'])
Z([1,false])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearResult'])
Z(z[1])
Z([3,'getKeyWord'])
Z([3,'searchId'])
Z(z[0])
Z([[7],[3,'keyWord']])
Z(z[0])
Z([3,'container'])
Z(z[3])
Z([3,'104'])
Z(z[11])
Z([3,'9452'])
Z([[7],[3,'isShowFilterLabel']])
Z([a,[3,'container '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seriesData']],[3,'isState']],[[6],[[6],[[7],[3,'specData']],[3,'list']],[3,'length']]],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']]],[1,'padd1'],[1,'']]])
Z([[6],[[7],[3,'tabs']],[3,'list']])
Z([3,'index'])
Z([3,'tabsTap'])
Z([a,[3,'tabs__item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'tabs']],[3,'currentKey']],[[6],[[7],[3,'item']],[3,'key']]],[1,'tabs__active'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'tabs']],[3,'currentKey']],[[6],[[7],[3,'item']],[3,'key']]])
Z([[2,'==='],[[6],[[7],[3,'tabs']],[3,'currentKey']],[1,'all']])
Z([[7],[3,'hotCard215']])
Z(z[28])
Z([[7],[3,'hotCard222']])
Z(z[30])
Z([[7],[3,'hotCard254']])
Z(z[32])
Z([[2,'&&'],[[7],[3,'statinfo']],[[6],[[7],[3,'statinfo']],[3,'match_word_cate_id']]])
Z([[7],[3,'statinfo']])
Z([[6],[[7],[3,'seriesData']],[3,'seriesid']])
Z([3,'seriesJumpTap'])
Z([3,'series__box temp__box'])
Z(z[36])
Z([3,'series__card'])
Z([3,'series__title search-result'])
Z([[7],[3,'seriesData']])
Z([3,'card'])
Z([3,'series__title__text'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']],[[6],[[7],[3,'seriesData']],[3,'isState']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']],[[2,'=='],[[6],[[7],[3,'seriesData']],[3,'state']],[1,40]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']],[[2,'=='],[[6],[[7],[3,'seriesData']],[3,'state']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']],[[2,'=='],[[6],[[7],[3,'seriesData']],[3,'state']],[1,10]]])
Z([[2,'==='],[[7],[3,'typeSearch']],[1,'spec']])
Z([[7],[3,'cpsInfo']])
Z([[2,'==='],[[7],[3,'typeSearch']],[1,'series']])
Z([3,'inquiryTap'])
Z([3,'jumpPageTap'])
Z(z[42])
Z([[6],[[6],[[7],[3,'specData']],[3,'list']],[3,'length']])
Z([[7],[3,'typeSearch']])
Z(z[51])
Z(z[55])
Z([3,'spec__box temp__box'])
Z([[6],[[6],[[7],[3,'specData']],[3,'tabs']],[3,'length']])
Z([3,'seriesSubTabChange'])
Z([[6],[[7],[3,'specData']],[3,'current']])
Z([[6],[[7],[3,'specData']],[3,'tabs']])
Z([3,'series__list'])
Z([[6],[[7],[3,'specData']],[3,'list']])
Z(z[21])
Z([3,'specJumpTap'])
Z([3,'series__item  search-result'])
Z(z[24])
Z(z[25])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[52])
Z(z[24])
Z(z[25])
Z(z[56])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'specData']],[3,'total']],[1,3]],[[2,'==='],[[7],[3,'typeSearch']],[1,'series']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'specData']],[3,'total']],[1,3]],[[2,'==='],[[7],[3,'typeSearch']],[1,'spec']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'typeSearch']],[1,'brand']],[[7],[3,'brandName']]])
Z([3,'brand__modular'])
Z([3,'brand__fillter__box'])
Z([[6],[[7],[3,'fillterOne']],[3,'length']])
Z([3,'brand__fillter__one'])
Z([[7],[3,'fillterOne']])
Z(z[21])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[6],[[7],[3,'fillterThree']],[3,'length']])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[2,'>'],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']],[1,1]]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'levelid']]]])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'brandid']]]])
Z(z[86])
Z(z[18])
Z([[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']])
Z([3,'brand__series__box'])
Z([[6],[[7],[3,'brandSeries']],[3,'list']])
Z(z[21])
Z(z[52])
Z(z[53])
Z(z[24])
Z(z[25])
Z(z[11])
Z([3,'search'])
Z([[2,'>'],[[6],[[7],[3,'brandSeries']],[3,'count']],[1,5]])
Z([[6],[[7],[3,'brandSeries']],[3,'isShow']])
Z([[2,'!'],[[6],[[7],[3,'brandSeries']],[3,'pageEnd']]])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'brandSeries']],[3,'pageLoading']]])
Z([3,'暂无结果，换个条件试试'])
Z([[6],[[7],[3,'activityList']],[3,'length']])
Z([[7],[3,'activityList']])
Z(z[21])
Z(z[25])
Z([[6],[[6],[[7],[3,'allData']],[3,'list']],[3,'length']])
Z([[6],[[7],[3,'allData']],[3,'list']])
Z(z[21])
Z(z[25])
Z([[6],[[7],[3,'item']],[3,'duration']])
Z([[7],[3,'brandName']])
Z([3,'advertisingCard'])
Z(z[24])
Z([[7],[3,'promotion']])
Z([[7],[3,'typeId']])
Z([[2,'>'],[[6],[[6],[[7],[3,'allData']],[3,'list']],[3,'length']],[1,3]])
Z([[6],[[7],[3,'allData']],[3,'pageEnd']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'fillterOne']],[3,'length']]],[[2,'==='],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,0]]],[[6],[[7],[3,'allData']],[3,'pageEnd']]],[[2,'==='],[[6],[[6],[[7],[3,'allData']],[3,'list']],[3,'length']],[1,0]]],[[2,'==='],[[6],[[6],[[7],[3,'specData']],[3,'list']],[3,'length']],[1,0]]],[[6],[[7],[3,'allData']],[3,'pageLoading']]])
Z([a,[3,'没有找到和”'],z[11],[3,'”相符的结果']])
Z([[2,'==='],[[6],[[7],[3,'tabs']],[3,'currentKey']],[1,'car']])
Z([[6],[[7],[3,'carData']],[3,'list']])
Z(z[21])
Z([3,'clickReport'])
Z(z[52])
Z(z[53])
Z(z[24])
Z(z[25])
Z(z[11])
Z([[2,'>'],[[6],[[6],[[7],[3,'carData']],[3,'list']],[3,'length']],[1,10]])
Z([[6],[[7],[3,'carData']],[3,'pageEnd']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'carData']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'carData']],[3,'pageLoading']]])
Z([a,z[123][1],z[11],z[123][3]])
Z([3,'appInquiry'])
Z(z[3])
Z([3,'appLogin'])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_20=true;
var x=['./searchpackage/search/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_20_1()
var oVH=_mz(z,'app-navigation',['back',0,'bind:back',1,'bind:home',1,'canBack',2,'home',3,'title',4],[],e,s,gg)
_(r,oVH)
var cWH=_mz(z,'searchheader',['bind:clear',6,'bind:focus',1,'bind:key',2,'id',3,'isClose',4,'keyWord',5,'searchStatus',6],[],e,s,gg)
_(r,cWH)
var oXH=_n('view')
_rz(z,oXH,'class',13,e,s,gg)
var aZH=_mz(z,'resources-banner',['city',14,'clientType',1,'keyWord',2,'psId',3],[],e,s,gg)
_(oXH,aZH)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,18,e,s,gg)){lYH.wxVkey=1
}
var t1H=_n('view')
_rz(z,t1H,'class',19,e,s,gg)
var o4H=_v()
_(t1H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_mz(z,'view',['bindtap',22,'class',1,'data-index',2,'data-item',3],[],f7H,o6H,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,26,f7H,o6H,gg)){cAI.wxVkey=1
}
cAI.wxXCkey=1
_(c8H,o0H)
return c8H
}
o4H.wxXCkey=2
_2z(z,20,x5H,e,s,gg,o4H,'item','index','index')
var e2H=_v()
_(t1H,e2H)
if(_oz(z,27,e,s,gg)){e2H.wxVkey=1
var oBI=_v()
_(e2H,oBI)
if(_oz(z,28,e,s,gg)){oBI.wxVkey=1
var cLI=_n('hot-card215')
_rz(z,cLI,'itemdata',29,e,s,gg)
_(oBI,cLI)
}
var lCI=_v()
_(e2H,lCI)
if(_oz(z,30,e,s,gg)){lCI.wxVkey=1
var hMI=_n('hot-card222')
_rz(z,hMI,'itemdata',31,e,s,gg)
_(lCI,hMI)
}
var aDI=_v()
_(e2H,aDI)
if(_oz(z,32,e,s,gg)){aDI.wxVkey=1
var oNI=_n('hot-card254')
_rz(z,oNI,'itemdata',33,e,s,gg)
_(aDI,oNI)
}
var tEI=_v()
_(e2H,tEI)
if(_oz(z,34,e,s,gg)){tEI.wxVkey=1
var cOI=_n('ad-card')
_rz(z,cOI,'statinfo',35,e,s,gg)
_(tEI,cOI)
}
var eFI=_v()
_(e2H,eFI)
if(_oz(z,36,e,s,gg)){eFI.wxVkey=1
var oPI=_mz(z,'view',['bindtap',37,'class',1,'data-seriesid',2],[],e,s,gg)
var lQI=_n('view')
_rz(z,lQI,'class',40,e,s,gg)
var tSI=_mz(z,'view',['class',41,'data-item',1,'data-sort',2],[],e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',44,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,45,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,46,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(bUI,oXI)
if(_oz(z,47,e,s,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(bUI,fYI)
if(_oz(z,48,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(bUI,cZI)
if(_oz(z,49,e,s,gg)){cZI.wxVkey=1
}
var h1I=_v()
_(bUI,h1I)
if(_oz(z,50,e,s,gg)){h1I.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
cZI.wxXCkey=1
h1I.wxXCkey=1
_(tSI,bUI)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,51,e,s,gg)){eTI.wxVkey=1
}
eTI.wxXCkey=1
_(lQI,tSI)
var o2I=_mz(z,'series-card',['bind:inquiry',52,'bind:jump',1,'itemData',2,'specLength',3,'typeSearch',4],[],e,s,gg)
_(lQI,o2I)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,57,e,s,gg)){aRI.wxVkey=1
}
aRI.wxXCkey=1
_(oPI,lQI)
_(eFI,oPI)
}
var bGI=_v()
_(e2H,bGI)
if(_oz(z,58,e,s,gg)){bGI.wxVkey=1
var c3I=_n('view')
_rz(z,c3I,'class',59,e,s,gg)
var o4I=_v()
_(c3I,o4I)
if(_oz(z,60,e,s,gg)){o4I.wxVkey=1
var l5I=_mz(z,'app-subtab-list',['bind:change',61,'current',1,'items',2],[],e,s,gg)
_(o4I,l5I)
}
var a6I=_n('view')
_rz(z,a6I,'class',64,e,s,gg)
var b9I=_v()
_(a6I,b9I)
var o0I=function(oBJ,xAJ,fCJ,gg){
var hEJ=_mz(z,'view',['bindtap',67,'class',1,'data-index',2,'data-item',3,'data-specid',4],[],oBJ,xAJ,gg)
var oFJ=_mz(z,'spec-card',['bind:inquiry',72,'index',1,'itemdata',2,'typeSearch',3],[],oBJ,xAJ,gg)
_(hEJ,oFJ)
_(fCJ,hEJ)
return fCJ
}
b9I.wxXCkey=4
_2z(z,65,o0I,e,s,gg,b9I,'item','index','index')
var t7I=_v()
_(a6I,t7I)
if(_oz(z,76,e,s,gg)){t7I.wxVkey=1
}
var e8I=_v()
_(a6I,e8I)
if(_oz(z,77,e,s,gg)){e8I.wxVkey=1
}
t7I.wxXCkey=1
e8I.wxXCkey=1
_(c3I,a6I)
o4I.wxXCkey=1
o4I.wxXCkey=3
_(bGI,c3I)
}
var oHI=_v()
_(e2H,oHI)
if(_oz(z,78,e,s,gg)){oHI.wxVkey=1
var cGJ=_n('view')
_rz(z,cGJ,'class',79,e,s,gg)
var eLJ=_n('view')
_rz(z,eLJ,'class',80,e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,81,e,s,gg)){bMJ.wxVkey=1
var fQJ=_n('view')
_rz(z,fQJ,'class',82,e,s,gg)
var hSJ=_v()
_(fQJ,hSJ)
var oTJ=function(oVJ,cUJ,lWJ,gg){
var tYJ=_v()
_(lWJ,tYJ)
if(_oz(z,85,oVJ,cUJ,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
return lWJ
}
hSJ.wxXCkey=2
_2z(z,83,oTJ,e,s,gg,hSJ,'item','index','index')
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,86,e,s,gg)){cRJ.wxVkey=1
}
cRJ.wxXCkey=1
_(bMJ,fQJ)
}
var oNJ=_v()
_(eLJ,oNJ)
if(_oz(z,87,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_v()
_(eLJ,xOJ)
if(_oz(z,88,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(eLJ,oPJ)
if(_oz(z,89,e,s,gg)){oPJ.wxVkey=1
}
bMJ.wxXCkey=1
oNJ.wxXCkey=1
xOJ.wxXCkey=1
oPJ.wxXCkey=1
_(cGJ,eLJ)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,90,e,s,gg)){oHJ.wxVkey=1
}
var lIJ=_v()
_(cGJ,lIJ)
if(_oz(z,91,e,s,gg)){lIJ.wxVkey=1
var eZJ=_n('view')
_rz(z,eZJ,'class',92,e,s,gg)
var o2J=_v()
_(eZJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_mz(z,'brand-series',['bind:inquiry',95,'bind:jump',1,'index',2,'itemdata',3,'keyWord',4,'pageKey',5],[],f5J,o4J,gg)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=4
_2z(z,93,x3J,e,s,gg,o2J,'item','index','index')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,101,e,s,gg)){b1J.wxVkey=1
}
b1J.wxXCkey=1
_(lIJ,eZJ)
}
var aJJ=_v()
_(cGJ,aJJ)
if(_oz(z,102,e,s,gg)){aJJ.wxVkey=1
var c9J=_n('app-network')
_rz(z,c9J,'networkAwait',103,e,s,gg)
_(aJJ,c9J)
}
var tKJ=_v()
_(cGJ,tKJ)
if(_oz(z,104,e,s,gg)){tKJ.wxVkey=1
var o0J=_n('list-nodata')
_rz(z,o0J,'text',105,e,s,gg)
_(tKJ,o0J)
}
oHJ.wxXCkey=1
lIJ.wxXCkey=1
lIJ.wxXCkey=3
aJJ.wxXCkey=1
aJJ.wxXCkey=3
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(oHI,cGJ)
}
var xII=_v()
_(e2H,xII)
if(_oz(z,106,e,s,gg)){xII.wxVkey=1
var lAK=_v()
_(xII,lAK)
var aBK=function(eDK,tCK,bEK,gg){
var xGK=_n('activity-list')
_rz(z,xGK,'itemdata',109,eDK,tCK,gg)
_(bEK,xGK)
return bEK
}
lAK.wxXCkey=4
_2z(z,107,aBK,e,s,gg,lAK,'item','index','index')
}
var oJI=_v()
_(e2H,oJI)
if(_oz(z,110,e,s,gg)){oJI.wxVkey=1
var oHK=_n('view')
var cJK=_v()
_(oHK,cJK)
var hKK=function(cMK,oLK,oNK,gg){
var aPK=_n('s-card')
_rz(z,aPK,'itemdata',113,cMK,oLK,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,114,cMK,oLK,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(oNK,aPK)
var eRK=_mz(z,'search-advertising',['brandName',115,'componentName',1,'currentIndex',2,'promotionInfo',3,'typeId',4],[],cMK,oLK,gg)
_(oNK,eRK)
return oNK
}
cJK.wxXCkey=4
_2z(z,111,hKK,e,s,gg,cJK,'item','index','index')
var fIK=_v()
_(oHK,fIK)
if(_oz(z,120,e,s,gg)){fIK.wxVkey=1
var bSK=_n('list-loading')
_rz(z,bSK,'isEnd',121,e,s,gg)
_(fIK,bSK)
}
fIK.wxXCkey=1
fIK.wxXCkey=3
_(oJI,oHK)
}
var fKI=_v()
_(e2H,fKI)
if(_oz(z,122,e,s,gg)){fKI.wxVkey=1
var oTK=_n('list-nodata')
_rz(z,oTK,'text',123,e,s,gg)
_(fKI,oTK)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
lCI.wxXCkey=1
lCI.wxXCkey=3
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
bGI.wxXCkey=3
oHI.wxXCkey=1
oHI.wxXCkey=3
xII.wxXCkey=1
xII.wxXCkey=3
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
fKI.wxXCkey=3
}
var b3H=_v()
_(t1H,b3H)
if(_oz(z,124,e,s,gg)){b3H.wxVkey=1
var fWK=_v()
_(b3H,fWK)
var cXK=function(oZK,hYK,c1K,gg){
var l3K=_mz(z,'car-card',['bind:click',127,'bind:inquiry',1,'bind:jump',2,'index',3,'itemdata',4,'keyWord',5],[],oZK,hYK,gg)
_(c1K,l3K)
return c1K
}
fWK.wxXCkey=4
_2z(z,125,cXK,e,s,gg,fWK,'item','index','index')
var xUK=_v()
_(b3H,xUK)
if(_oz(z,133,e,s,gg)){xUK.wxVkey=1
var a4K=_n('list-loading')
_rz(z,a4K,'isEnd',134,e,s,gg)
_(xUK,a4K)
}
var oVK=_v()
_(b3H,oVK)
if(_oz(z,135,e,s,gg)){oVK.wxVkey=1
var t5K=_n('list-nodata')
_rz(z,t5K,'text',136,e,s,gg)
_(oVK,t5K)
}
xUK.wxXCkey=1
xUK.wxXCkey=3
oVK.wxXCkey=1
oVK.wxXCkey=3
}
e2H.wxXCkey=1
e2H.wxXCkey=3
b3H.wxXCkey=1
b3H.wxXCkey=3
_(oXH,t1H)
lYH.wxXCkey=1
_(r,oXH)
var e6K=_mz(z,'app-inquiry',['id',137,'safeArea',1],[],e,s,gg)
_(r,e6K)
var b7K=_n('app-user-login')
_rz(z,b7K,'id',139,e,s,gg)
_(r,b7K)
var o8K=_mz(z,'app-privacy-setting',['bind:agree',140,'id',1],[],e,s,gg)
_(r,o8K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/result/index.wxml'] = [$gwx4_XC_20, './searchpackage/search/result/index.wxml'];else __wxAppCode__['searchpackage/search/result/index.wxml'] = $gwx4_XC_20( './searchpackage/search/result/index.wxml' );
	;__wxRoute = "searchpackage/search/result/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/result/index.js";define("searchpackage/search/result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),n=v(require("../../../utils/debounce")),s=v(require("../../../requests/request.js")),c=v(require("../../../service/user.js")),l=v(require("../../../utils/util.js")),o=v(require("../../../service/location")),d=require("../../../service/getQueryId.js"),u=require("../../../utils/cityMap.js"),h=require("../helper/handle.js"),p=require("../helper/hannelParam"),f=v(require("../../../utils/cache/cacheutil.js"));function v(e){return e&&e.__esModule?e:{default:e}}var g=[],b={allSeriesBottom:"xs_wxapp_9999999999_WXXCXZHSSJGYDBXFXJAN_0000_eGuEAP70",allSeriesCardUsed:"4|127|1837|0|205500|304544",allSeriesCardYjhx:"4|127|1837|0|205503|304549",allSeriesCardCzcjj:"4|127|1837|0|205501|304553",allSeriesCardInquiry:"4|127|1837|0|205503|304547",allSeriesSpecList:"xs_wxapp_9999999999_WXXCXZHSSJGYCXKPXJAN_0000_SL2VlVCg",allSpecList:"4|127|1837|0|205503|304548",allSpecCardUsed:"4|127|1837|0|205503|304551",allSpecCardYjhx:"4|127|1837|0|205503|304550",zhaoCardSpecList:"4|127|1837|0|205501|304545",allBrandSeriesList:"4|127|1837|0|205503|304577",allBrandSeriesUsedList:"4|127|1837|0|205502|304576"};function k(e){var t=e.data,a=t.seriesData,r=a.seriesid,i=a.relevant,n=t.currentType;try{if("evcar"===n)return;i.map((function(e,t){if("全景看车"!==e.title){var a=e.url.split("=");a[1]?(a[1]=r,e.url=a.join("=")):e.url="".concat(e.url,"?seriesid=").concat(r)}else getApp().AH_STAT.Event.stat("evt","show","auto_mini_series_3d_show",{seriesId:r})})),e.setData({"seriesData.relevant":i})}catch(e){console.log(e)}}Page({data:{tabs:{list:[{title:"全部",key:"all",pvEvent:"",clickEvent:"auto_mini_search_result_list_all_click"},{title:"找车",key:"car",pvEvent:"",clickEvent:"auto_mini_search_result_list_car_click"},{title:"二手车",key:"usedcar",pvEvent:"",clickEvent:"auto_mini_search_result_list_used_car_click"}],currentKey:"all"},currentType:"newcar",typeSearch:"",seriesData:[],specData:{tabs:[],current:0,list:[],total:0},allData:{list:[],offset:0,pageSize:20,pageEnd:!1,pageLoading:!1},carData:{list:[],pageIndex:1,pageSize:10,pageEnd:!1,pageLoading:!1},observeReportItems:[],brandSeries:{list:[],count:0,pageLoading:!1,isShow:!1},isLabelMore:!1,isShowLabelMore:!1,fillterOne:[],keyWord:"",cityInfo:{},fillterThree:{},selectBrand:{},current:"",paramsChild:{},pcmxImpressUrls:[],hotCard215:null,hotCard222:null,hotCard254:null,cpsInfo:null,activityList:[]},onLoad:function(e){var t=this,n=e.keyWord,s=e.current;n=decodeURIComponent(n),this.__sectionShow=!0;var c=getCurrentPages();this.$page=c[c.length-2],getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_result_pv",i(i({},e),{},{keyWord:n})),s?this.setData({"tabs.currentKey":s,keyWord:n},r(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getLocationData();case 2:t.getBaseData(n);case 3:case"end":return e.stop()}}),e)})))):(this.setData({keyWord:n},r(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getLocationData();case 2:t.getBaseData(n);case 3:case"end":return e.stop()}}),e)})))),getApp().ah_stat().pvBegin("view/search/index/result"))},onShow:function(){var e=this,t=this.data,a=t.selectFilter,r=t.selectedBrand,i=t.selectBrand;if(a&&a.fillterThree&&a.fillterThree.length&&(this.setData({fillterThree:a.fillterThree}),JSON.stringify(a.paramsChild)!==JSON.stringify(g)&&(g=a.paramsChild,this.getFilterBrand(),this.isLabelMore()),this.data.selectFilter=[]),r&&r.brandid){if(JSON.stringify(i)===JSON.stringify(r))return;this.setData({selectBrand:r},(function(){(0,p.buryingPointEventClick)(p.eventClick.brand.brand,{argv:r.brandname}),e.filterBrandLoad()})),this.data.selectedBrand={}}this.searchModelShowEvent(),this.__sectionShow&&(getApp().ah_stat().pvBegin("view/search/index/result"),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_result_pv",this.options))},onHide:function(){getApp().ah_stat().pvEnd("view/search/index/result"),this.reportViewResult()},onUnload:function(){this.setData({"allData.pageEnd":!1,"allData.pageLoading":!1,"allData.list":[],"allData.offset":0}),g=[],this.__renderEvent||(this.$page.setData({_keyWord:this.data.keyWord}),this.__renderEvent=!1),this.setData({selectFilter:[],paramsChild:[],fillterThree:[],selectBrand:null}),f.default.put(f.default.SearchFilter,{},-1),this.__sectionShow=!1,getApp().ah_stat().pvEnd("view/search/index/result"),this.reportViewResult(),this.__observerResult&&this.__observerResult.disconnect()},onReachBottom:function(){this.getBaseData(this.data.keyWord,1)},onShareTimeline:function(){var e=this.options,t=this.data.keyWord;return{imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",title:"汽车之家-搜一搜，一定有你想看的呦!",query:l.default.setQueryParam(i(i({},e),{},{key:t})).replace("?","")}},onShareAppMessage:function(){var e=this.data.keyWord;return{title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_sousuo_icon.jpg",desc:"搜索您要找的车",path:"/searchpackage/search/result/index?keyWord=".concat(encodeURIComponent(e))}},onPageScroll:function(){this.data.isShowFilterLabel&&this.cloneFilterLabel()},getLocationData:function(){var e=this;return r(a().mark((function t(){var r;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.default.getArea();case 2:r=t.sent,e.setData({cityInfo:r});case 4:case"end":return t.stop()}}),t)})))()},getBaseData:function(e){var t=arguments,i=this;return r(a().mark((function r(){var n,s;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n=t.length>1&&void 0!==t[1]?t[1]:0,s=i.data.tabs.currentKey,a.t0=s,a.next="all"===a.t0?5:"car"===a.t0?7:9;break;case 5:return i.getResultByAll(e,n),a.abrupt("break",9);case 7:return i.getResultByCar(e,n),a.abrupt("break",9);case 9:case"end":return a.stop()}}),r)})))()},getResultByAll:function(e,n){var l=this;return r(a().mark((function o(){var d,u,f,v,b,_,y,m,T,C,w,S,x,D,A,E,I,L,R,P,B,O,j,q,F,W,H,U,J;return a().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(d=l.data,u=d.allData,f=u.offset,v=u.pageSize,b=u.list,_=u.pageEnd,y=d.cityInfo.cityid,m=d.keyWord,d.hotCard,T=d.hotCard215,C=d.hotCard222,w=d.hotCard254,0===n&&(f=0,b=[],_=!1,l.data.allData.pageLoading=!1,l.data.allData.list=[],g=[],l.data.brandSeries.count=0),S={q:encodeURIComponent(e||m),offset:f,size:v,tm:"app",app_platform:"ios",pf:"rn",chl:"zonghe",cityid:y,user_id:c.default.getUser()?c.default.getUser().userid:0,uid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc2",uuid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc2",deviceid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc2",app_ver:"11.35.5",rn_version:"2.8.0"},o.prev=3,!_){o.next=7;break}return console.log("已经到底"),o.abrupt("return");case 7:return o.next=9,s.default.getSearchPage({data:S});case 9:if(x=o.sent,(0,p.addSearchRecord)(e),D=x.result,A=D.hitlist,E=D.statinfo,x&&!x.returncode&&A&&0!==A.length){o.next=14;break}throw x;case 14:I=(0,h.hannelHitList)(A),L=I.typeSearch,R=I.currentType,P=I.seriesData,B=I.specData,O=I.articleData,j=I.brandId,q=I.brandName,F=I.brandSeries,W=I.fillterData,H=I.filterParams,T||(T=A.find((function(e){return"m"===e.type&&215===e.jsonObject.id}))),C||(C=A.find((function(e){return"m"===e.type&&222===e.jsonObject.id}))),w||(w=A.find((function(e){return"m"===e.type&&254===e.jsonObject.id}))),l.setData({statinfo:E,hotCard215:T,hotCard222:C,hotCard254:w}),0!==n||l.data.brandSeries.count||"brand"!==L||l.setData(i(i({typeSearch:L,brandId:j||0,brandName:q||"",brandSeries:F||[],fillterData:W||[]},(0,h.hannelFillterTypes)(JSON.parse(JSON.stringify(W))||[])),{},{filterParams:H}),(function(){setTimeout((function(){l.getFilterThreeTop()}),800),l.openObserveResultCard(),l.openObserveAdvertisement(),l.getActivityData(F.list.length?F.list[0].seriesid:0),l.isLabelMore(),l.cloneFilterLabel()})),l.data.seriesData.seriesid||l.data.specData.list.length||void 0===P||void 0===B||l.setData({typeSearch:L,currentType:R,seriesData:P,specData:B},r(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(40!==P.state&&(l.openObserveResultCard(),l.openObserveAdvertisement()),l.getCpsInfo(),l.getActivityData(P?P.seriesid:0),"spec"!==L||40===P.state){e.next=5;break}return e.abrupt("return");case 5:k(l);case 6:case"end":return e.stop()}}),e)}))));try{0===n&&(U=setTimeout((function(){l.data.typeSearch&&(["brand","series","spec"].includes(L)&&l.searchModelShowEvent(),clearTimeout(U))}),200))}catch(e){console.error(e)}if(0!==f||l.data.allData.list.length||O&&void 0!==O&&O.length){o.next=26;break}return J=A.length>0?A.length:1,l.setData({"allData.offset":f+J,"allData.pageEnd":!1,"allData.pageLoading":!1,"allData.list":[]},r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l.getResultByAll(e||m);case 2:case"end":return t.stop()}}),t)})))),o.abrupt("return");case 26:void 0!==O&&l.setData({"allData.list":[].concat(t(b),t(O)),"allData.offset":f+A.length,"allData.pageEnd":!!l.data.allData.pageLoading&&0===O.length},(function(){l.getPromotionData()})),o.next=33;break;case 29:o.prev=29,o.t0=o.catch(3),console.error("综合-error",o.t0),l.setData({"allData.list":b,"allData.offset":f,"allData.pageEnd":!0,"allData.pageLoading":!0});case 33:return o.prev=33,l.setData({"allData.pageLoading":!0}),o.finish(33);case 36:case"end":return o.stop()}}),o,null,[[3,29,33,36]])})))()},getActivityData:function(e){var t=this;return r(a().mark((function r(){var n,c,l,o,d;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.data.cityInfo.cityid,e){a.next=3;break}return a.abrupt("return");case 3:return c=[],a.prev=4,a.next=7,s.default.getZhiYuTongActivity({data:{cityId:n,seriesId:e}});case 7:if(!(l=a.sent).returncode&&l.result){a.next=10;break}throw l;case 10:o=l.result,d=o.image.replace("https://","").replace("http://",""),d="https:".concat(d),c.push({key:"zhixiao",image:d,title:o.name,btnText:o.buttonText,tips:"活动时间：".concat(o.beginTime," 至 ").concat(o.endTime),extInfo:i(i({},o),{},{cityid:n,seriesid:e})}),a.next=19;break;case 16:a.prev=16,a.t0=a.catch(4),console.error("车banner-zhixiao",a.t0);case 19:t.setData({activityList:c},(function(){t.activityListObserveResultCard(e)}));case 20:case"end":return a.stop()}}),r,null,[[4,16]])})))()},searchModelShowEvent:function(){var e=this.data.typeSearch;"spec"===e&&getApp().ah_stat().Event.stat("evt","show","auto_search_modelbox_show"),"series"===e&&getApp().ah_stat().Event.stat("evt","show","auto_search_seriesbox_show"),"brand"===e&&getApp().ah_stat().Event.stat("evt","show","auto_search_findcarbox_show")},getResultByCar:function(e,i){var n=this;return r(a().mark((function r(){var l,o,d,u,p,f,v,g,b,k,_;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(l=n.data,o=l.carData,d=o.list,u=o.offset,p=o.pageSize,f=o.pageEnd,v=l.cityInfo.cityid,g=l.keyWord,a.prev=1,0===i&&(u=0,d=[],f=!1,n.data.allData.pageLoading=!1,n.data.allData.list=[]),!f){a.next=6;break}return console.log("已经到底"),a.abrupt("return");case 6:return a.next=8,s.default.getSearchPage({data:{cityid:v,user_id:c.default.getUser()?c.default.getUser().userid:0,chl:"zhaoche",q:encodeURIComponent(e||g),offset:u,size:p,tm:"app",uid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc2",uuid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc",deviceid:"b6b451dcdee709169c99cecc6d1adb79c9630ccc",rn_version:"2.8.0"}});case 8:if(b=a.sent,k=b.result.hitlist,!b.returncode&&0!==k.length){a.next=12;break}throw b;case 12:_=(0,h.handleSeries)(b,e),n.setData({"carData.list":[].concat(t(d),t(_)),"carData.offset":u+k.length,"carData.pageEnd":0===k.length},(function(){n.openObserveResultCard()})),d.length>0&&n.triggerEvent("success",e),a.next=21;break;case 17:a.prev=17,a.t0=a.catch(1),console.log(a.t0),n.setData({"carData.pageEnd":!0});case 21:return a.prev=21,n.setData({"carData.pageLoading":!0}),a.finish(21);case 24:case"end":return a.stop()}}),r,null,[[1,17,21,24]])})))()},getFilterThreeTop:function(){var e=this;try{wx.createSelectorQuery().in(this).select("#brandCard").boundingClientRect((function(t){if(t){var a=t.height+t.top+10;e.setData({filterThreeTop:a})}})).exec()}catch(e){console.log(e)}},getFilterBrand:function(){var e=this;return r(a().mark((function t(){var r,i,n,s,c,l;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.keyWord,n=r.filterParams,t.prev=1,s=(0,p.hannelParamsObject)(g),t.next=5,(0,p.getBrandCondition)(i,n,s);case 5:c=t.sent,l=c.brandSeries,e.setData({brandSeries:l},(function(){e.openObserveResultCard(),e.getActivityData(l.list.length?l.list[0].seriesid:0)})),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(1),console.error(t.t0);case 13:case"end":return t.stop()}}),t,null,[[1,10]])})))()},filterOneTap:(0,n.default)((function(e){var t=this,a=e.currentTarget.dataset,r=a.item,i=(a.type,this.data),n=(i.fillterData,i.fillterOne);(0,p.buryingPointEventClick)(r.clickEvent),n.map((function(e,t){e.isChecked=!1,e.type===r.type&&(e.isChecked=!e.isChecked)})),this.hannelParams("sort",r,!1),this.setData({fillterOne:n},(function(){t.cloneFilterLabel()}))}),300),filterTowTap:(0,n.default)((function(e){var t=this,a=e.currentTarget.dataset.item,r=this.data.fillterTwo;"brandid"===r.type&&(0,p.buryingPointEventClick)(p.eventClick.brand.brand,{argv:a.name}),"levelid"===r.type&&(0,p.buryingPointEventClick)(p.eventClick.brand.level),"more"!==a.type?(r.data.map((function(e){e.isChecked=!1,a.isChecked||e.type===a.type&&(e.isChecked=!e.isChecked)})),this.hannelParams(r.type,a.isChecked?{}:a,!1),this.setData({fillterTwo:r},(function(){t.cloneFilterLabel()}))):wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=brand"})}),300),filterThreeTap:(0,n.default)((function(e){var t=e.currentTarget.dataset,a=t.item,r=t.index,i=this.data.fillterThree;(0,p.buryingPointEventClick)(p.eventClick.brand.type),i.map((function(e){e.data.map((function(e){e.isCheckbox||(e.isChecked=!1),e.isCheckbox&&(e.isChecked=!0)})),e.isChecked=!1,e.isOpenChilds=!1,e.typeIcon="down",e.type===a.type&&(e.isChecked=!a.isChecked,e.isOpenChilds=!a.isOpenChilds,e.typeIcon=e.isOpenChilds?"up":"down")})),this.setData({fillterThree:i,fillterThreeIndex:r,isShowFilterLabel:i[r].isOpenChilds})}),300),filterThreeLabelTap:(0,n.default)((function(e){var t=e.currentTarget.dataset.item,a=this.data,r=a.fillterThreeIndex,i=a.fillterThree;i[r].data.map((function(e,a){t.name===e.name&&t.type===e.type&&(e.isChecked=!e.isChecked)})),this.setData({fillterThree:i})}),300),labelTap:(0,n.default)((function(){var e=this,t=this.data,a=t.fillterThreeIndex,r=t.fillterThree;this.setData({"brandSeries.pageLoading":!1,"brandSeries.list":[],"brandSeries.pageEnd":!1,"brandSeries.count":0,"brandSeries.isShow":!0}),r[a].data.map((function(e){if(e.isChecked){if(e.isCheckbox=!0,e.children&&e.children.length){var t=e.children.filter((function(e){return"全部"===e.name}));e.children.map((function(e){e.isCheckbox=!0,e.isChecked=!0})),t.length&&(e.isCheckedNums=e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length)}}else if(e.isCheckbox=!1,e.children&&e.children.length){var a=e.children.filter((function(e){return"全部"===e.name}));e.children.map((function(e){e.isCheckbox=!1,e.isChecked=!1})),a.length&&(e.isCheckedNums=e.children.filter((function(e){return e.isCheckbox||e.isChecked})).length)}}));var i=r[a].data.filter((function(e){return e.isCheckbox}));i.length?i.map((function(e){g=(0,p.hannelSelectParams)(r[a].type,e,!0,r,a,g,!0,JSON.parse(JSON.stringify(g)),!0)})):g=(0,p.hannelSelectParams)(r[a].type,{},!0,r,a),r[a].isCheckbox=i.length>0,r[a].isChecked=i.length>0,r[a].isCheckbox?(r[a].isChecked=!0,r[a].typeIcon="down"):(r[a].isChecked=!1,r[a].typeIcon="down"),r[a].isOpenChilds=!1,this.setData({fillterThree:r,isShowFilterLabel:!1},(function(){e.isLabelMore()})),this.getFilterBrand()}),300),cloneFilterLabel:(0,n.default)((function(){var e=this,t=this.data,a=t.fillterThreeIndex,r=t.fillterThree;if(t.isShowFilterLabel){r[a].data.map((function(e){e.isCheckbox?(e.isCheckbox=!0,e.isChecked=!0):(e.isCheckbox=!1,e.isChecked=!1)})),r[a].typeIcon="down",r[a].isOpenChilds=!1;var i=r[a].data.filter((function(e){return e.isCheckbox}));r[a].isCheckbox=i.length>0,r[a].isChecked=i.length>0,this.setData({fillterThree:r,isShowFilterLabel:!1},(function(){e.isLabelMore()}))}}),300),isLabelMore:function(){var e=this.data,t=(e.fillterThree,[]);t=e.fillterData.filter((function(e){return"brandid"===e.type})).length?g.filter((function(e){return e.isCheckbox||"levelid"===e.type})):g.filter((function(e){return e.isCheckbox})),this.setData({isLabelMore:t.length>0})},hannelParams:function(e,t){var a=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],r=this.data,i=r.fillterThree,n=r.fillterThreeIndex;this.setData({"brandSeries.pageLoading":!1,"brandSeries.list":[],"brandSeries.pageEnd":!1,"brandSeries.count":0,"brandSeries.isShow":!0}),g=a?g.length?(0,p.hannelSelectParams)(e,t,a,i,n):(0,p.hannelSelectParams)(e,t,a,i,n,g,!0):(g.length,(0,p.hannelSelectParams)(e,t,a,[],0,g,!0)),this.getFilterBrand()},pageJumpFilterTap:(0,n.default)((function(){var e=this.data,t=e.keyWord,a=e.brandId,r=e.fillterData,i=e.fillterOne,n=e.fillterTwo,s=e.fillterThree,c=e.filterParams,l=e.isShowFilterLabel;f.default.put(f.default.SearchFilter,{fillterOne:i,fillterTwo:n,fillterThree:s,fillterData:r,paramsChild:g,filterParams:c},-1),wx.navigateTo({url:"/searchpackage/search/filter/index?keyWord=".concat(t,"&brandId=").concat(a)}),l&&this.cloneFilterLabel(),(0,p.buryingPointEventClick)(p.eventClick.brand.filter)}),300),pageJumpFilterSeriesTap:(0,n.default)((function(){var e=this.data,t=e.keyWord,a=e.brandId,r=e.fillterData,i=e.fillterOne,n=e.fillterTwo,s=e.fillterThree,c=e.filterParams;(0,p.buryingPointEventClick)(p.eventClick.brand.more),f.default.put(f.default.SearchFilter,{fillterOne:i,fillterTwo:n,fillterThree:s,fillterData:r,paramsChild:g,filterParams:c},-1),wx.navigateTo({url:"/searchpackage/search/filter-series/index?keyWord=".concat(t,"&brandId=").concat(a)})}),300),openObserveResultCard:function(){var e=this,t=this.data,a=t.typeSearch;t.seriesData;this.__observerResult=this.createIntersectionObserver({observeAll:!0}),this.__observerResult.relativeToViewport({bottom:10}).observe(".search-result",(function(t){if(0!=t.intersectionRatio){var r=t.dataset,n=r.type,s=r.item,c=r.index,l=r.sort,o={seriesid:s.seriesid||s.seriesId};if(l&&"card"===l&&"series"===a&&40===s.state||"spec"===a&&l&&"card"===l&&40===s.state){if("series"===a)try{getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSeriesCardUsed},o)),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSeriesCardYjhx},o))}catch(e){console.log(e)}"spec"===a&&(getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSpecCardUsed},o)),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSpecCardYjhx},o)))}l&&"card"===l&&"series"===a&&s.isState&&(getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSeriesCardCzcjj},o)),getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",i({linkid:b.allSeriesCardInquiry},o)));if(["allBrandSeriesUsedList","allSeriesUsedList"].includes(s.linkType))return;if(!s.isState)return;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:b[s.linkType],seriesid:s.seriesid||s.seriesId,specid:s.id||0,position:c||0}),"selcar"===n&&e.selCarResultReport(c)}}))},activityListObserveResultCard:function(e){var t=this.data.cityInfo.cityid;this.__observerResult=this.createIntersectionObserver({observeAll:!0}),this.__observerResult.relativeToViewport({bottom:10}).observe(".activity__item",(function(a){0!=a.intersectionRatio&&getApp().ah_stat().Event.stat("evt","show","auto_mini_search_box_zytactivity_show",{cityid:t,seriesid:e})}))},selCarResultReport:function(t){var a=this.data.carData.list;if(!a[t].isReport){var r=a[t];this.data.observeReportItems.push({object_p:r.p,stra:r.__pvInfo});var i="carData.list[".concat(t,"].isReport");this.setData(e({},i,!0))}},clickReport:function(e){var t=this.data.keyWord;getApp().AH_STAT.Event.stat("evt","click","search_click",(0,d.getReportInfo)(t,e.detail))},openObserveAdvertisement:function(){var e=this.data.statinfo.match_word_cate_id;this.__observerResult=this.createIntersectionObserver({observeAll:!0}),this.__observerResult.relativeToViewport({bottom:10}).observe(".advertising__card",(function(t){if(0!=t.intersectionRatio)switch(parseInt(e)){case 4:getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_brand_advert_show");break;case 8:getApp().AH_STAT.Event.stat("evt","show","auto_sou_result_series_advert_show")}}))},jumpPageTap:(0,n.default)((function(e){var t=e.type,a=this.data.seriesData,r=a.seriesid,n=a.relevant;if("tap"===t){var s=e.currentTarget.dataset.item,c=s.url,o=s.title;o&&"全景看车"===o&&getApp().AH_STAT.Event.stat("evt","click","auto_mini_series_3d_click",{seriesId:r});var d=n.filter((function(e){return e.title===o}));return d.length&&d[0].clickEvent&&(0,p.buryingPointEventClick)(d[0].clickEvent),void wx.navigateTo({url:c})}if("jump"===t){var u=e.detail,h=e.detail,f=h.clickEvent,v=h.clickExt,g=h.params;g&&g.linkType&&(g.linkid=b[g.linkType],delete g.linkType,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",i({},g))),l.default.sweetJumpToNext(u),f&&getApp().ah_stat().Event.stat("evt","click",f,v||"")}}),300),inquiryTap:(0,n.default)((function(e){var t=e.detail;t.linkType&&(t.linkid=b[t.linkType],delete t.linkType),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",i({},t)),getApp().inquiry(i({},t))}),300),seriesJumpTap:(0,n.default)((function(e){var t=e.currentTarget.dataset,a=t.seriesid,r=t.type,i=this.data,n=i.keyWord,s=i.seriesData.seriesid,c=i.typeSearch;wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(a||s,"&query=").concat(n,"&openfrom=search")}),r&&"more"===r?(0,p.buryingPointEventClick)(p.eventClick[c].more):(0,p.buryingPointEventClick)(p.eventClick[c].jumpSeries)}),300),specJumpTap:(0,n.default)((function(e){var t=e.currentTarget.dataset,a=t.specid,r=t.item,i=this.data,n=i.keyWord,s=i.seriesData.seriesid,c=i.typeSearch;"allSeriesUsedList"!==r.linkType?(wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(s,"&specid=").concat(a,"&query=").concat(n,"&openfrom=search")}),(0,p.buryingPointEventClick)(p.eventClick[c].jumpSpec)):wx.navigateTo({url:"/car-package/pages/spec/index?seriesid=".concat(s,"&specid=").concat(r.id,"&menucurrent=2")})}),300),reportViewResult:function(){var e=this.data.keyWord;this.data.observeReportItems.length>0&&(getApp().AH_STAT.Event.stat("evt","show","search_sight_show",(0,d.getReportInfo)(e,this.data.observeReportItems)),this.data.observeReportItems=[])},filterBrandLoad:function(){var e=this.data,t=e.selectBrand,a=e.fillterTwo,r=a.data.map((function(e){return e.isChecked=!1,e})).filter((function(e){return e.name!==t.brandname})).filter((function(e,t){return t<9}));r.push({type:"more",logo:"https://z.autoimg.cn/miniprogram_service/wxapp/search/filter_grey_right.png",name:"全部",seriescount:0,children:null,isChecked:!1});var i={type:t.brandid,logo:t.logo,name:t.brandname,seriescount:0,children:null,isChecked:!0};r.unshift(i),a.data=r,this.hannelParams(a.type,i,!1),this.setData({fillterTwo:a,brandScrollLeft:0})},tabsTap:(0,n.default)((function(e){var t=this,a=e.currentTarget.dataset.item,r=this.data,i=r.cityInfo.cityid,n=r.keyWord;if(r.isShowFilterLabel&&this.cloneFilterLabel(),getApp().ah_stat().Event.stat("evt","click",a.clickEvent,""),"usedcar"!==a.key)this.setData({"tabs.currentKey":a.key},(function(){t.getBaseData()}));else{var s=(0,u.getCityInfoById)(i),c="https://m.che168.com/app/".concat(s.pinyin,"/list/?sourcename=ahxiaochengxu&kw=").concat(n,"&issearch=1");wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(c))})}}),300),seriesSubTabChange:(0,n.default)((function(e){var t=e.detail,a=t.key,r=t.list,i=t.total;this.setData({"specData.current":a,"specData.list":r,"specData.total":i})}),300),clearResult:(0,n.default)((function(e){this.navigateBack("")}),200),backTap:(0,n.default)((function(){getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_return_click",{argv:"resultspage"}),this.navigateBack(this.data.keyWord)}),200),homeTap:(0,n.default)((function(){wx.reLaunch({url:"/pages/home/index"})}),200),navigateBack:function(e){if(this.$page)return"searchpackage/search/index"===this.$page.route?(this.__renderEvent=!0,void this.$page.setData({_keyWord:e||""},(function(){console.log("navigateBack"),wx.navigateBack({delta:1})}))):void wx.navigateBack();wx.redirectTo({url:"/searchpackage/search/index"})},getCpsInfo:function(){var e=this;return r(a().mark((function t(){var r,i,n,c,l,o,d,u,h;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data,i=r.seriesData.seriesid,n=r.cityInfo,t.prev=1,t.next=4,s.default.getCPSProduct({data:{positionId:118,seriesId:i,cityId:n.cityid}});case 4:if(!(c=t.sent).returncode&&c.result){t.next=7;break}throw c;case 7:l=c.result,o=l.adTxtList,d=l.showaction,u=l.clickaction,h=l.extvalue,e.setData({cpsInfo:{content:o[0],showEvent:d,clickEvent:u,argv:h}});try{d&&getApp().AH_STAT.Event.stat("evt","show",d,h)}catch(e){console.log(e)}t.next=14;break;case 12:t.prev=12,t.t0=t.catch(1);case 14:case"end":return t.stop()}}),t,null,[[1,12]])})))()},getPromotionData:function(){var e=this;return r(a().mark((function t(){var r,i,n,c,l,o,d,u;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data,i=r.statinfo,n=i.match_word_cate_id,c=i.match_word_id,l=r.cityInfo.cityid,t.prev=1,"8"!==n&&"4"!==n){t.next=16;break}o={cityid:l,requestId:700,id:c},t.t0=parseInt(n),t.next=8===t.t0?7:4===t.t0?9:11;break;case 7:return o.positionId="wx-sslb-series",t.abrupt("break",11);case 9:return o.positionId="wx-sslb-brand",t.abrupt("break",11);case 11:return t.next=13,s.default.getPromotionData({data:o});case 13:d=t.sent,(u=d.result)&&u.length>=1&&e.setData({promotion:u,typeId:n});case 16:t.next=21;break;case 18:t.prev=18,t.t1=t.catch(1),console.log("效果广告车系品牌卡片err",t.t1);case 21:case"end":return t.stop()}}),t,null,[[1,18]])})))()}});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/result/index.js'});require("searchpackage/search/result/index.js");