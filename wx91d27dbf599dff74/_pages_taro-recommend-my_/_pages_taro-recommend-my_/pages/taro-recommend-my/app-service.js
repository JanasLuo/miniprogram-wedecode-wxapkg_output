var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/act-rank/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index',{"component":true,"usingComponents":{"goods-tags":"../../goods-tags/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/keywords/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/layout/list/index',{"component":true,"usingComponents":{"mall-goods":"../../goods/mall/index","image-swiper":"../../swiper/index","keywords":"../../keywords/index","xiao-yuan":"../../xiaoyuan/index","live-video":"../../live-video/index","video-card":"../../videoCard/index","minor":"../../minor/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index',{"component":true,"usingComponents":{"mall-goods":"../../goods/mall/index","new-user-goods":"../../newUserGoods/index","image-swiper":"../../swiper/index","keywords":"../../keywords/index","act-rank":"../../act-rank/index","xiao-yuan":"../../xiaoyuan/index","live-video":"../../live-video/index","video-card":"../../videoCard/index","minor":"../../minor/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/live-video/index',{"component":true,"usingComponents":{"thumb-up":"../thumb-up/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/loading/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/minor/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/swiper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/videoCard/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/taro-recommend-my/components/jd-recommend/index',{"component":true,"usingComponents":{"list":"./components/layout/list/index","waterfall":"./components/layout/waterfall/index","loading":"./components/loading/index"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5 || [];
__WXML_GLOBAL__.ops_set.$gwx5=z;
__WXML_GLOBAL__.ops_init.$gwx5=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx5();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/config-api.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../config-api"));exports.default=e.default;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/config-api.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/fe_report.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.umpBiz=exports.reportUMP=exports.Speed=void 0;var e=require("../../../common/fe_report/speed"),r=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../common/fe_report/usability"));exports.Speed=e.Speed,exports.reportUMP=function(e,o,t,p){r.report(o,t,p,e,!1)},exports.umpBiz=function(){for(var e=arguments.length,o=Array(e),t=0;t<e;t++)o[t]=arguments[t];r.umpBiz(o)};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/fe_report.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/global_config.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../common/global_config");exports.default=e.globalConfigGet;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/global_config.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/goto.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../common/navigator");exports.default=e.goto;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/goto.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/localstorage.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}(require("../../../common/localStorage"));exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/localstorage.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/report_manager.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ReportManager=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/Ptag/report_manager_wqvue"));exports.ReportManager=e.default;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/report_manager.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/request.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.request=void 0;var e=require("../../../common/request/request");exports.request=e.request;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/request.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/toast.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../common/toast/toast"));exports.default=e;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/toast.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/base/wxcontext.weapp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("../../../common/wxcontext")),u=e(require("../../../common/JD"));t.default.isXcx=!0,t.default.JD=u.default,exports.default=t.default;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/base/wxcontext.weapp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},t=function(){function e(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),t}}(),r=function(){function e(e,t){var r=[],o=!0,n=!1,i=void 0;try{for(var u,a=e[Symbol.iterator]();!(o=(u=a.next()).done)&&(r.push(u.value),!t||r.length!==t);o=!0);}catch(e){n=!0,i=e}finally{try{!o&&a.return&&a.return()}finally{if(n)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)},n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports._createClass=t,exports._get=function e(t,r,o){null===t&&(t=Function.prototype);var n=Object.getOwnPropertyDescriptor(t,r);if(void 0===n){var i=Object.getPrototypeOf(t);return null===i?void 0:e(i,r,o)}if("value"in n)return n.value;var u=n.get;if(void 0!==u)return u.call(o)},exports._classCallCheck=function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")},exports._possibleConstructorReturn=function(t,r){if(!t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!r||"object"!==(void 0===r?"undefined":e(r))&&"function"!=typeof r?t:r},exports._inherits=function(t,r){if("function"!=typeof r&&null!==r)throw new TypeError("Super expression must either be null or a function, not "+(void 0===r?"undefined":e(r)));t.prototype=Object.create(r&&r.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}}),r&&(Object.setPrototypeOf?Object.setPrototypeOf(t,r):t.__proto__=r)},exports._slicedToArray=r,exports._typeof=o,exports._extends=n,exports._toConsumableArray=function(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)},exports._objectWithoutProperties=function(e,t){var r={};for(var o in e)t.indexOf(o)>=0||Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r},exports._defineProperty=function(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/components/goods-tags/type.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var O={BEFORE_TITLE:1,BOTTOM_TITLE:2,AFTER_PRICE:3,BEFORE_PRICE:7,BOTTOM_PRICE:4,IN_BOTTOM_GOODS_IMG:8,IN_TOP_LEFT_GOODS_IMG:12};exports.default=O;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/goods-tags/type.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/components/goods/base/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../../npm/@tarojs/taro-weapp/index.js"),o=e(t),i=require("../../../../../common.js"),r=require("@base/function"),n=require("../../../../../base/fe_report.weapp.js"),a=e(require("../../../../../base/goto.weapp.js")),p=require("@base/url"),s=require("../../../utils.js"),l=require("../../../report.js"),u=require("../../../context.js"),c=function(e){function t(){return(0,i._classCallCheck)(this,t),(0,i._possibleConstructorReturn)(this,(t.__proto__||Object.getPrototypeOf(t)).apply(this,arguments))}return(0,i._inherits)(t,e),(0,i._createClass)(t,[{key:"componentWillMount",value:function(){this.isSupportObserver=this.$scope&&this.$scope.createIntersectionObserver;var e=(0,u.getContext)(this.props.cmpId).config,t=this.props.networkType;this.globalConfig=(0,i._extends)({},e,{networkType:t}),this.gotoDetailPage=(0,r.debounce)(this.gotoDetailPage,200,{leading:!0,trailing:!1})}},{key:"shouldComponentUpdate",value:function(e){if(this.props.data.id==e.data.id)return!1}},{key:"componentWillUnmount",value:function(){this.isSupportObserver=null,this.globalConfig=null,this.mask2Goods=null}},{key:"gotoMiniVideo",value:function(e){var t=this.props.data,o=void 0===t?{}:t;o.click_skuid=e,(0,l.report)(l.REPORT_ACTION.CLICK_VIDEO,o,this.globalConfig);var i="/pages/mini_video/mini_video?matId="+o.matId+"&type="+o.sourceType+"&source="+o.source+"&videoId="+o.videoId+"&skuId="+o.skuIds[0];console.log("推荐视频卡点击跳转至：",i),(0,a.default)(i)}},{key:"gotoDetailPage",value:function(e){if(this&&"object"!==(0,i._typeof)(this.globalConfig)){var t=(0,s.getPage)().route;return(0,n.umpBiz)({bizid:3069,operation:18,result:1,message:""+t})}o.default.eventCenter.trigger("clickGoodsGotoDetailPage");var r=this.globalConfig,u=r.onClick,c=r.rdConfig,d=void 0===c?{}:c,f=this.props.data;if(f&&(e&&(f.isVideo=e.isVideo,f.isdynamicPhoto=e.isdynamicPhoto),(0,l.report)(l.REPORT_ACTION.CLICK,f,this.globalConfig),(0,n.umpBiz)({bizid:3069,operation:18,result:0}),"function"!=typeof u||!0!==u.call(o.default.getCurrentPages().pop(),f))){var g=d.click,h=void 0===g?"":g;if(h){var v=2===String(h).split(/\./).length?h+"."+f.rdLink:h;return f.halfScreenJump&&f.halfScreenJump.appId&&""!=f.halfScreenJump.appId&&wx.openEmbeddedMiniProgram?(wx.openEmbeddedMiniProgram({appId:f.halfScreenJump.appId,path:f.halfScreenJump.path?f.halfScreenJump.path:"",success:function(){console.log("推荐组件打开半屏小程序成功")},fail:function(e){console.log("推荐组件打开半屏小程序成功",e),(0,a.default)(f.wxapplink,{ptag:v})}}),!1):(0,a.default)(f.wxapplink,{ptag:v})}var m=(0,p.getUrlParam)("ptag",f.wxapplink);return f.halfScreenJump&&f.halfScreenJump.appId&&""!=f.halfScreenJump.appId&&wx.openEmbeddedMiniProgram?(wx.openEmbeddedMiniProgram({appId:f.halfScreenJump.appId,path:f.halfScreenJump.path?f.halfScreenJump.path:"",success:function(){console.log("推荐组件打开半屏小程序成功")},fail:function(e){console.log("推荐组件打开半屏小程序成功",e),(0,a.default)(f.wxapplink,{ptag:m})}}),!1):(0,a.default)(f.wxapplink,{ptag:m})}}},{key:"formatPrice",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:2,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,r=String(e).split(/\./),n=(0,i._slicedToArray)(r,2),a=n[0],p=n[1];return a+"."+(void 0===p?"":p).padEnd(t,o)}},{key:"createIntersectionObserver",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.selector,o=void 0===t?"":t,i=e.callback,r=void 0===i?function(){}:i,n=e.options,a=void 0===n?{observeAll:!1,thresholds:[.5],initialRatio:0}:n;if(this.isSupportObserver&&o){var p=this.$scope&&this.$scope.createIntersectionObserver;if(p){var s=null;try{(s=p(a)).relativeToViewport({top:0,bottom:0}).observe(o,r)}catch(e){console.error(e)}return s}}}}]),t}(t.Component);exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/goods/base/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var T={BEFORE_TITLE:1,BOTTOM_TITLE:2,AFTER_PRICE:3,BOTTOM_PRICE:4,BEFORE_PRICE:7,BOTTOM_GOODS_IMG:8},_=["2005","2006","2010","2011","2017","2019","2020","2050","2051","2055","2054"];exports.TAG_TYPE=T,exports.JX_TAG_TPLS=_;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/context.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.setContext=exports.getContext=void 0;var e=require("../../common.js"),t={},o=function(e){return t[e]||{}};exports.getContext=o,exports.setContext=function(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(null===n)return delete t[r];var s=o(r);t[r]=(0,e._extends)({},s,n)};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/context.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){return[10249].includes(+e)}function t(e){var t=(0,c._extends)({},r(e.recpos)?x.recHome:x.recMall,e,{param:(0,c._extends)({},y.param,e.param)});return["pagenum","pagecount","recpos","func","startpos"].forEach(function(e){delete t.queryParams[e]}),t}function n(e){return console.log("北京侧接口请求开始"),new Promise(function(r){d.request.get({url:(0,f.getENV)(),channel:"http-direct",header:{"Content-Encoding":"br"},color:!0,verifyCode:"4fdb5",eidReport:!0,data:{appid:"jdmini-wx-search",functionId:"recommend_like",body:JSON.stringify(e),loginType:11,xAPIScval2:(0,p.get)("appType")||"wx"},ump:{bizId:3069,errBizId:3069,opId:17,errOpId:19,reportHook:function(e){var r=e.errcode,t=e.errmsg,n=e.data,o=void 0===n?{}:n,i=e.rs,s=void 0===i?"":i,a=(o.feeds||{}).content,c=0===(void 0===a?[]:a).length;return{code:c?1:r,message:""+(c?["errcode="+r,"rs="+s,"errmsg="+t].join("_"):t)}}}}).then(function(e){var t=e.body;console.log("成功调用北京侧接口"),r(t)}).catch(function(){console.log("北京侧接口请求失败"),r(!1)})})}function o(e,r){var t=e,n=t.extraProps,o=void 0===n?{}:n,i=t.ext,s=t.imgbase,d=o.itemType,u=void 0===d?{}:d;if(u.goods||u.newUserGoods){var p=(i||{}).icon,m=void 0===p?[]:p,v=r?304:314,y=m.filter(function(e){return e.type==g.TAG_TYPE.BOTTOM_TITLE}),x=m.filter(function(e){return e.type==g.TAG_TYPE.BOTTOM_PRICE});return r?v-=y.length?0:22:(v-=e.name.length>=11?0:21,v-=y.length?0:25,v-=x.length?0:20),r&&t.ext&&t.ext.icon&&t.ext.icon.length>0&&(t.ext.icon=y.length>0&&y[0]?[y[0]]:[]),(0,c._extends)({},t,{img:(0,f.getImageUrl)(s,{size:"345x345"}),itemHeight:v})}if(u.minor){var _=e,b=_.productInfos,h=(void 0===b?[]:b).filter(function(e){return e.price&&!Number.isNaN(Number(e.price))&&Number(e.price)>0});if(h.length>3){for(var k=h.slice(0,20),T=k.slice(0,4*parseInt(k.length/4)),P=[],A=0;A<T.length;)P.push(T.slice(A,A+4)),A+=4;return(0,c._extends)({},_,{itemHeight:273,productInfos:P})}return _.extraProps.itemType.minor=!1,(0,c._extends)({},_,{itemHeight:0})}if(u.act){var I="9040"===e.tpl,j=0;if(Array.isArray(e.advertInfos)&&e.advertInfos.some(function(e){return I?(0,f.isExistEmptyFields)((0,l.pick)(e,"img","link")):(0,f.isExistEmptyFields)((0,l.pick)(e,"imgbase","link"))}))return null;Array.isArray(e.advertInfos)&&(e.advertInfos=e.advertInfos.map(function(e,r){return 0===r&&(j=Math.min(548,Math.max(400,+e.picHeight||400))),I?(e.imgbase=(0,f.getImageUrl)(e.img,{size:"348x548"}),e.wxapplink=e.link,j=548):e.imgbase=(0,f.getImageUrl)(e.imgbase,{size:"345x"+j}),e.height=j,e}));var w=j?a.default.pxTransform(j+20).replace(/(r)px$/,"")/2:0;return(0,c._extends)({},e,{itemHeight:w})}if(u.keywords)return(0,c._extends)({},e,{itemHeight:210});if(u.rank)return(0,f.isExistEmptyFields)((0,l.pick)(e,"bg_img"))||Array.isArray(e.content)&&e.content.some(function(e){return(0,f.isExistEmptyFields)((0,l.pick)(e,"imgbase","name","link"))})?null:(e.bg_img=(0,f.getImageUrl)(e.bg_img,{size:"342x562"}),Array.isArray(e.content)&&(e.content=e.content.map(function(e){return e.imgbase=(0,f.getImageUrl)(e.imgbase,{size:"115x115"}),e})),(0,c._extends)({},e,{itemHeight:287}));if(u.xiaoyuan)return(0,c._extends)({},e,{itemHeight:251});if(u.liveVideo)return(0,c._extends)({},e,{itemHeight:456});if(u.video){var C=e;return C.videoProductInfos&&C.videoProductInfos.forEach(function(e){var r=String(e.price).split(/\./),t=(0,c._slicedToArray)(r,2),n=t[0],o=t[1],i=void 0===o?"":o;e.intPrice=n,e.floatPrice=i}),(0,c._extends)({},C,{itemHeight:273})}return null}function i(e){console.log("----tpl----",e);var r={goods:["7005610"],act:["9014","9038"]},t={goods:["9004","9041"],act:["9036","9040"],keywords:["9025"],rank:["9044"],xiaoyuan:["9045"],liveVideo:["9046"],video:["9050"],newUserGoods:["9051"],minor:["9037"]},n=[].concat((0,c._toConsumableArray)(r.goods),(0,c._toConsumableArray)(t.goods)),o=[].concat((0,c._toConsumableArray)(r.act),(0,c._toConsumableArray)(t.act)),i=[].concat((0,c._toConsumableArray)(t.keywords)),s=[].concat((0,c._toConsumableArray)(t.rank)),a=[].concat((0,c._toConsumableArray)(t.xiaoyuan)),d=[].concat((0,c._toConsumableArray)(t.liveVideo)),u=[].concat((0,c._toConsumableArray)(t.video)),p=[].concat((0,c._toConsumableArray)(t.newUserGoods)),l=[].concat((0,c._toConsumableArray)(t.minor));return{goods:n.includes(e),act:o.includes(e),keywords:i.includes(e),rank:s.includes(e),xiaoyuan:a.includes(e),liveVideo:d.includes(e),video:u.includes(e),newUserGoods:p.includes(e),minor:l.includes(e)}}function s(e){var r=e.params,t=e.result,n=e.silverType,s=t.feeds,a=void 0===s?[]:s,c=t.feedback,d=void 0===c?{ptag_close:"",list:[]}:c,u=r.pagenum,p=r.recpos,l=void 0===p?0:p,g=(0,f.getPage)().route+"_"+l,v=(0,m.getContext)(g).config,y=void 0===v?{}:v,x=y.rdLink,_=a.reduce(function(e,r,t){var s={itemType:i(r.tpl),index:t+1,rdLink:++x,page:u,silverType:n},a=Object.assign({},r,{extraProps:s});if(!(a=o(a,n)))return e;var c=s.itemType,p=(void 0===c?{}:c).goods&&{maskConf:{ptag:d.ptag_close,btns:(d.list||[]).map(function(e){return!e.action&&(e.action=1),e})}};return e.push(Object.assign(a,p)),e},[]);return(0,m.setContext)(g,{config:Object.assign(y,{rdLink:x})}),_}Object.defineProperty(exports,"__esModule",{value:!0}),exports.removeRecommendFeed=exports.getRecommendFeedsAddSilvertype=void 0;var a=e(require("../../npm/@tarojs/taro-weapp/index.js")),c=require("../../common.js"),d=require("../../base/request.weapp.js"),u=e(require("../../base/wxcontext.weapp.js")),p=require("@base/cookie"),l=require("@base/object"),m=require("./context.js"),g=require("./constant.js"),f=require("./utils.js"),v=(0,f.getUserType)(),y={func:"item_rec",recpos:0,param:{pagenum:1,pagecount:20,startpos:0,ptag:"",sku:"",cid1:"",cid2:"",cid3:""},clientVersion:a.default.getApp().version||(0,p.get)("wxapp_version")},x={recMall:(0,c._extends)({type:"itemrec"},y),recHome:(0,c._extends)({type:"homerec"},y)};exports.getRecommendFeedsAddSilvertype=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:x.recMall,r=arguments[1],o=(a.default.getSystemInfoSync()||{}).platform,i=void 0===o?"android":o,d=t(e),u=d.queryParams,l=void 0===u?{}:u,m=d.param,g=d.recpos,y=(0,c._objectWithoutProperties)(d,["queryParams","param","recpos"]),_=y.func,b=(0,c._objectWithoutProperties)(y,["func"]),h=(0,c._extends)({func:_,recpos:g,platform:i,param:decodeURIComponent(JSON.stringify((0,c._extends)({userType:v},m,l))),wxapp_scene:(0,p.get)("wxapp_scene")||null},b);return Promise.all([n(h),(0,f.getUserSilverType)(r,e.param.pagenum)]).then(function(e){if(e[0]){var r=e[0],t=r.data,n=void 0===t?{}:t,o=r.errcode,i=r.errmsg;if("成功"==(void 0===i?"":i)||"0"==o){var a=n.feeds||{},c=a.content,d=void 0===c?[]:c,u=a.feedback,p=void 0===u?{}:u,l=s({params:{pagenum:m.pagenum,recpos:g,appType:y.appType,preNum:m.startpos},result:{feeds:d,feedback:p},silverType:e[1]});return 0==o&&l.length?Promise.resolve({result:l,response:e[0],silverType:e[1]}):Promise.resolve(!1)}return Promise.resolve(!1)}return Promise.resolve(!1)})},exports.removeRecommendFeed=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return d.request.get({url:(0,f.getENV)(),channel:"http-direct",data:{appid:"jdmini-wx-search",functionId:"recommend_feedback",body:JSON.stringify((0,c._extends)({},e)),loginType:1},dataType:u.default.isXcx?"json":"jsonp"}).then(function(e){var r=e.body,t=r.errcode,n=r.errmsg,o=void 0===n?"":n;return 0==t?Promise.resolve({response:r}):Promise.reject(new Error(o))},function(e){return Promise.reject(e)})};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/polyfill.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";String.prototype.padEnd||(String.prototype.padEnd=function(t,n){return t>>=0,n=String(void 0!==n?n:""),this.length>t?String(this):((t-=this.length)>n.length&&(n+=n.repeat(t/n.length)),String(this)+n.slice(0,t))});
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/polyfill.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var i=e.action,t=void 0===i?a.CLK:i,d=e.pps,p=void 0===d?"":d,n=e.ptag,s=void 0===n?"":n;if(p){var u=t===a.CLK?"https://wq.jd.com/mcoss/rpds/report":"https://wq.jd.com/mcoss/rpds/batchrp",c=(0,r._extends)({},t===a.CLK&&{type:"click2",pps:encodeURIComponent(p)},t===a.EXPOSURE&&{refer:"",val:encodeURIComponent([p,s].join(","))});o.request.get({url:u,channel:"http-direct",priority:"REPORT",data:c}).then(function(){}).catch(function(){})}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ReportManager=exports.REPORT_ACTION=exports.report=exports.addPtag=void 0;var i=require("@base/object"),r=require("../../common.js"),t=require("../../base/report_manager.weapp.js"),o=require("../../base/request.weapp.js"),d=require("./context.js"),p=require("./utils.js"),n={EXPOSURE:1,CLICK:2,FEED_BACK:3,EXPOSURE_PPS:4,CLICK_PPS:5,EXPOSURE_RANK:6,EXPOSURE_AD:7,CLICK_AD:8,EXPOSURE_VIDEO:9,CLICK_VIDEO:10,EXPOSURE_MINOR:11,EXPOSURE_MINOR_SHOP:12,CLICK_MINOR_SHOP:13},a={CLK:1,EXPOSURE:2},s=null,u=[];exports.addPtag=t.ReportManager.addPtag;exports.report=function(){var o,c=arguments.length>0&&void 0!==arguments[0]?arguments[0]:n.EXPOSURE,_=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},g=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},v=g.rdConfig,l=void 0===v?{}:v,y=g.mpConfig,k=void 0===y?{}:y,P=g.recId,f=g.queryParams,E=void 0===f?{}:f,I=g.networkType,m=void 0===I?"":I,x=""==m?-1:"wifi"==m?0:1,R=(0,p.getPage)().route+"_"+P,h=(0,d.getContext)(R).exposureByPage,S=E.sku,C=void 0===S?"":S,O=String(C||"").replace(/,/g,"_"),b=l.exposure,M=void 0===b?"":b,L=l.click,U=void 0===L?"":L,N=k.pageId,q=void 0===N?"":N,K=k.goodsClickEventId,X=void 0===K?"":K,T=k.goodsExposureEventId,j=void 0===T?"":T,w=k.notGoodsClickEventId,A=void 0===w?"":w,D=k.notGoodsExposureEventId,V=void 0===D?"":D,B=k.minorExposure,H=void 0===B?"":B,G=k.minorShopClick,F=void 0===G?"":G,J=k.minorShopExposure,z=void 0===J?"":J,Q=_.id,W=void 0===Q?"":Q,Y=_.pps,Z=void 0===Y?1:Y,$=_.feedBack,ee=void 0===$?{}:$,ie=_.ext,re=void 0===ie?{}:ie,te=_.extraProps,oe=void 0===te?{}:te,de=_.tpl,pe=void 0===de?"":de,ne=_.advertId,ae=void 0===ne?"":ne,se=_.videoId,ue=void 0===se?"":se,ce=_.halfScreenJump,_e=void 0===ce?{}:ce,ge=_.frame,ve=void 0===ge?"":ge,le=_.showState,ye=void 0===le?{}:le,ke=_.highlightVideo,Pe=void 0===ke?{}:ke,fe=_.skuIds,Ee=void 0===fe?[]:fe,Ie=_.click_skuid,me=void 0===Ie?"":Ie,xe=_.minorShop,Re=void 0===xe?{}:xe,he=Pe&&Pe.playUrl&&""!=Pe.playUrl?1:0,Se=oe.index,Ce=oe.page,Oe=re.click_url,be=re.expose_url,Me=re.rp,Le=void 0===Me?{}:Me,Ue=(0,i.isPlainObject)(Le)?Le:{},Ne=_e.appId,qe=void 0===Ne?"":Ne,Ke=_e.path,Xe=void 0===Ke?"":Ke,Te=Ue.clk_type,je=void 0===Te?"":Te,we=Ue.recpos,Ae=Ue.ad_sid,De=Ue.sid,Ve=Ue.reqsig,Be=Ue.ad_type,He=Ue.broker_info,Ge=Ue.user_layer,Fe=Ue.source,Je=void 0===Fe?"":Fe,ze=Ue.buriedPointSource,Qe=void 0===ze?"":ze,We=Ue.highlighttype,Ye=void 0===We?"":We,Ze=Ue.storeid,$e=void 0===Ze?"-100":Ze,ei=Ue.venderid,ii=void 0===ei?"-100":ei,ri=Ue.time,ti=void 0===ri?"-100":ri,oi=Ue.distance,di=void 0===oi?"-100":oi,pi=Ue.usertype,ni=void 0===pi?"-100":pi,ai=Ue.goods_type,si=void 0===ai?-100:ai,ui=Ue.skuid,ci=void 0===ui?"":ui,_i=Ue.cidGroupRelation,gi=void 0===_i?"":_i,vi=Ue.buriedStr,li=void 0===vi?"":vi,yi=ye.isdynamicPhoto?"2":1==Ye?"1":0==Ye&&1==he?"0":"",ki=(o={},(0,r._defineProperty)(o,n.CLICK,function(){t.ReportManager.pinLikeClick({report_url:Oe,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,sid:De,reqsig:Ve,ad_type:Be,skuid:W,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",storeid:$e&&""!=$e?$e:"-100",venderid:ii&&""!=ii?ii:"-100",time:ti&&""!=ti?ti:"-100",distance:di&&""!=di?di:"-100",usertype:ni&&""!=ni?String(ni):"-100",goods_type:si&&""!=si?Number(si):-100,pps:Z,recpos:we,skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:U,ext:Ue,appId:qe,path:Xe,eventId:X,pageId:q,card_type:Number(pe),wifitype:x,highlightvid:he,highlighttype:yi,skutype:Pe&&Pe.differenceProduct?"5":"",vidplay:ye.isVideo||ye.isdynamicPhoto?"1":"0"})}),(0,r._defineProperty)(o,n.EXPOSURE,function(){u.push({report_url:be,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,sid:De,reqsig:Ve,ad_type:Be,skuid:W,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",storeid:$e&&""!=$e?$e:"-100",venderid:ii&&""!=ii?ii:"-100",time:ti&&""!=ti?ti:"-100",distance:di&&""!=di?di:"-100",usertype:ni&&""!=ni?String(ni):"-100",goods_type:si&&""!=si?Number(si):-100,pps:Z,recpos:we,skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:M,ext:Ue,eventId:j,pageId:q,card_type:Number(pe),wifitype:x,highlightvid:he,highlighttype:yi,skutype:Pe&&Pe.differenceProduct?"5":"",vidplay:ye.isVideo||ye.isdynamicPhoto?"1":"0",appId:qe,path:Xe}),s=setTimeout(function(){u.length&&t.ReportManager.pinLikeExposure(u),u=[],s&&clearTimeout(s)},200),h&&!h[Ce]&&M&&(t.ReportManager.addPtagExposure(M),h[Ce]=!0)}),(0,r._defineProperty)(o,n.FEED_BACK,function(){t.ReportManager.dislikeReport((0,r._extends)({source:Je,ad_sid:De||Ae,reqsig:Ve,ad_type:Be,skuid:W,id:0,page:Ce,index:Se,broker_info:He,recpos:we,user_layer:Ge,skus:O},ee.id&&{fbr:ee.id},ee.ptag&&{ptag:ee.ptag},ee.type&&{type:ee.type}))}),(0,r._defineProperty)(o,n.EXPOSURE_PPS,function(){var i=_.ptag,r=void 0===i?"":i;t.ReportManager.addPtagExposure(r,{active_id:W}),e({action:a.CLK,pps:Z,ptag:r})}),(0,r._defineProperty)(o,n.CLICK_PPS,function(){var i=_.ptag,r=void 0===i?"":i;t.ReportManager.addPtag(r,{active_id:W}),e({action:a.EXPOSURE,pps:Z,ptag:r})}),(0,r._defineProperty)(o,n.EXPOSURE_RANK,function(){var e=re.icon,i=(((void 0===e?[]:e)||[]).find(function(e){return"2055"===e.tpl})||{}).ptag,r=void 0===i?"":i;r&&t.ReportManager.addPtagExposure(r,{position:Se})}),(0,r._defineProperty)(o,n.EXPOSURE_AD,function(){u.push({report_url:be,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,reqsig:Ve,ad_type:Be,skuid:W,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",pps:Z,recpos:String(P),skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:M,ext:Ue,itemindex:1,advertId:ae,titleid:ae,videoId:ue,card_type:Number(pe),eventId:V,pageId:q,wifitype:x,frame:ve}),s=setTimeout(function(){u.length&&t.ReportManager.pinLikeExposure(u),u=[],s&&clearTimeout(s)},200),h&&!h[Ce]&&M&&(t.ReportManager.addPtagExposure(M),h[Ce]=!0)}),(0,r._defineProperty)(o,n.CLICK_AD,function(){t.ReportManager.pinLikeClick({report_url:Oe,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,reqsig:Ve,ad_type:Be,skuid:W,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",pps:Z,recpos:String(P),skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:U,ext:Ue,itemindex:1,advertId:ae,titleid:ae,videoId:ue,card_type:Number(pe),eventId:A,pageId:q,wifitype:x,frame:ve})}),(0,r._defineProperty)(o,n.EXPOSURE_VIDEO,function(){u.push({report_url:be,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,reqsig:Ve,ad_type:Be,skuid:Ee.join(","),click_skuid:me,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",pps:Z,recpos:String(P),skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:M,ext:Ue,itemindex:1,advertId:ae,titleid:ue,videoId:ue,card_type:Number(pe),eventId:V,pageId:q,wifitype:x}),s=setTimeout(function(){u.length&&t.ReportManager.pinLikeExposure(u),u=[],s&&clearTimeout(s)},200),h&&!h[Ce]&&M&&(t.ReportManager.addPtagExposure(M),h[Ce]=!0)}),(0,r._defineProperty)(o,n.CLICK_VIDEO,function(){t.ReportManager.pinLikeClick({report_url:Oe,source:Qe&&""!=Qe?Qe:"-100",ad_sid:De,reqsig:Ve,ad_type:Be,skuid:Ee.join(","),click_skuid:me,id:0,page:Ce,index:Se-1,broker_info:He&&""!=He?He:"-100",pps:Z,recpos:String(P),skus:O,main_sku:""!=O?O:"-100",user_layer:Ge,clk_type:je,ptag:U,ext:Ue,itemindex:1,advertId:ae,titleid:ue,videoId:ue,card_type:Number(pe),eventId:A,pageId:q,wifitype:x})}),(0,r._defineProperty)(o,n.EXPOSURE_MINOR,function(){u.push({index:Se,recpos:String(P),eventId:H,pageId:q,mainskuid:ci,touchstone_expids:li,buriedPointSource:Qe,cid:gi}),s=setTimeout(function(){u.length&&t.ReportManager.pinLikeExposure(u),u=[],s&&clearTimeout(s)},200)}),(0,r._defineProperty)(o,n.EXPOSURE_MINOR_SHOP,function(){u.push({eventId:z,pageId:q,index:Se,recpos:String(P),skuid:Re.sku,page:Number(ve),touchstone_expids:li,buriedPointSource:Qe,price:Re.price}),s=setTimeout(function(){u.length&&t.ReportManager.pinLikeExposure(u),u=[],s&&clearTimeout(s)},200)}),(0,r._defineProperty)(o,n.CLICK_MINOR_SHOP,function(){t.ReportManager.pinLikeClick({eventId:F,pageId:q,index:Se,recpos:String(P),skuid:Re.sku,page:Number(ve),buriedPointSource:Qe,touchstone_expids:li,price:Re.price})}),o)[c];ki&&ki()},exports.REPORT_ACTION=n,exports.ReportManager=t.ReportManager;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/components/jd-recommend/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(){return[].concat((0,o._toConsumableArray)(r.default.getCurrentPages())).pop()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPageRecommendIdByRecid=exports.getUserSilverType=exports.getENV=exports.getUserType=exports.getRGBA=exports.isExistEmptyFields=exports.getImageUrl=exports.getPage=void 0;var r=e(require("../../npm/@tarojs/taro-weapp/index.js")),o=require("../../common.js"),n=require("@base/object"),i=require("@base/url"),s=e(require("../../base/localstorage.weapp.js")),c=e(require("../../base/global_config.weapp.js"));exports.getPage=t,exports.getImageUrl=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return(0,i.forceHttps)((0,i.getImgUrl)(e,t))},exports.isExistEmptyFields=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"[object String]";if(!(0,n.isPlainObject)(e))return!1;var r=function(e){return Object.prototype.toString.call(e)===t};return Object.values(e).some(function(e){return r(e)&&0===e.trim().length})},exports.getRGBA=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!/^#[0-9A-F]{8}$/i.test(e))return e;e=e.replace(/^#/,"");var t=[0,2,4,6].map(function(t){var r=16*parseInt(e.charAt(t),16)+parseInt(e.charAt(t+1),16);return 0===t?(r/255).toFixed(3):r}),r=(0,o._slicedToArray)(t,4),n=r[0];return"rgba("+r[1]+","+r[2]+","+r[3]+","+n+")"},exports.getUserType=function(){var e=s.default.getSync("IndexTypeCookie");return console.log("IndexTypeCookie:",e),e&&e.floorInfo&&e.floorInfo.userLabel?e.floorInfo.userLabel:""},exports.getENV=function(){return"https://api.m.jd.com/client.action"},exports.getUserSilverType=function(e,t){var o=r.default.getApp().silverHairInfo||{};return new Promise(function(r){if(1==t)try{(0,c.default)("elderly").then(function(e){r(!!(e&&e.switchs&&e.switchs.recommend&&"1"==o.oldVersion))})}catch(e){console.log("推荐银发获取开关失败",e),r(!1)}else r(e)})},exports.getPageRecommendIdByRecid=function(e){var r=t().route,o="";return r.includes("list")?o="W_jdgwxcx_OrderList":r.includes("detail")?o="W_jdgwxcx_OrderDetail":r.includes("follow")&&(o="W_jdgwxcx_OrderDeliveryDetail"),{10257:"W_jdgwxcx_MyJD",10253:"W_jdgwxcx_cart_kg",10254:"W_jdgwxcx_cart",10255:"W_jdgwxcx_OrderFinish_Success",10256:o,10262:"W_jdgwxcx_productdetail_4tab",10267:"W_jdgwxcx_productdetail_nsp"}[e]||""};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/components/jd-recommend/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/constant/icons-tpl.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.ICONS_TPL={2001:["txt1"],2002:["url1","txt1"],2003:["txt1"],2004:["txt1"],2005:["txt1","txt2"],2006:["url1"],2007:["url1","txt1"],2008:["txt1"],2009:["txt1"],2010:["url1","txt1"],2011:["txt1"],2012:["txt1"],2013:["url1","txt1"],2014:["url1","url2","txt1"],2015:["url1","txt1"],2016:["txt1"],2017:["url1","txt1"],2018:["txt1"],2019:["url1","txt1","txt2"],2020:["url1","txt1","txt2","txt3","txt4"],2021:["url1","txt1"],2022:["url1","txt1"],2023:["url1","txt1"],2024:["url1","txt1"],2028:["url1","txt1","txt2"],2033:["url1","url2","url3","url4","url5","url6","url7","url8","url9","url10"],2037:["txt1"],2050:["txt1","txt1color","bgcolor"],2051:["txt1","txt1color","bgcolor","url1"],2052:["txt1","txt1color","bgcolor","url1"],2053:["url1","url2","txt1"],2055:["txt1","url2"],2058:["url1"],2066:["txt1","txt2"],2069:["txt1"]};
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/constant/icons-tpl.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/npm/@tarojs/taro-weapp/dist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(t){return(e="function"==typeof Symbol&&"symbol"===ae(Symbol.iterator)?function(e){return void 0===e?"undefined":ae(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":void 0===e?"undefined":ae(e)})(t)}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function n(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}function o(e,t,o){return t&&n(e.prototype,t),o&&n(e,o),e}function r(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function i(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},o=Object.keys(n);"function"==typeof Object.getOwnPropertySymbols&&(o=o.concat(Object.getOwnPropertySymbols(n).filter(function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),o.forEach(function(t){r(e,t,n[t])})}return e}function a(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&c(e,t)}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function c(e,t){return(c=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function u(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function l(e,t){return!t||"object"!==(void 0===t?"undefined":ae(t))&&"function"!=typeof t?u(e):t}function p(e){return f(e)||h(e)||d()}function f(e){if(Array.isArray(e)){for(var t=0,n=new Array(e.length);t<e.length;t++)n[t]=e[t];return n}}function h(e){if(Symbol.iterator in Object(e)||"[object Arguments]"===Object.prototype.toString.call(e))return Array.from(e)}function d(){throw new TypeError("Invalid attempt to spread non-iterable instance")}function v(t,n){if("object"!==e(t)&&"object"!==e(n))return t===n;if(null===t&&null===n)return!0;if(null===t||null===n)return!1;if(ue(t,n))return!0;var o=t?Object.keys(t):[],r=n?Object.keys(n):[];if(o.length!==r.length)return!1;for(var i=0;i<o.length;i++){var a=o[i];if(!n.hasOwnProperty(a)||!ue(t[a],n[a]))return!1}return!0}function m(e){return"/"===e.charAt(0)?e:"/"+e}function g(){var e=getCurrentPages(),t=e[e.length-1];return m(t.route||t.__route__)}function _(t){if(!t||"object"!==e(t)||"[object Object]"!={}.toString.call(t))return!1;var n=Object.getPrototypeOf(t);if(null===n)return!0;var o=hasOwnProperty.call(n,"constructor")&&n.constructor;return"function"==typeof o&&o instanceof o&&Function.prototype.toString.call(o)===Function.prototype.toString.call(Object)}function y(e){if(!e||!_(e))return!1;for(var t in e)if(e.hasOwnProperty(t))return!1;return!0}function b(e){return void 0===e}function $(e){return"function"==typeof e}function w(e){return Array.isArray(e)}function C(e){var t;if(w(e)){t=[];for(var n=e.length,o=0;o<n;o++)t.push(C(e[o]))}else{if(!_(e))return e;t={};for(var r in e){var i=C(e[r]);t[r]=i}}return t}function S(t,n){for(var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",i=t.length,a=0;a<i;a++){(function(i){var a=t[i],s=n[i],c="".concat(r,"[").concat(i,"]");if(a===s)return"continue";if(e(a)!==e(s))o[c]=a;else if("object"!==e(a))o[c]=a;else{var u=w(a),l=w(s);if(u!==l)o[c]=a;else if(u&&l)a.length<s.length?o[c]=a:S(a,s,o,"".concat(c));else if(!a||!s||fe(a).length<fe(s).length)o[c]=a;else{var p=_(a);p&&Object.keys(s).some(function(e){if(void 0===a[e]&&void 0!==s[e])return p=!1,!0}),p?P(a,s,o,"".concat(c,".")):o[c]=a}}})(a)}return o}function P(t,n){for(var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"",i=fe(t),a=i.length,s=0;s<a;s++){(function(a){var s=i[a],c=t[s],u=n[s],l="".concat(r).concat(s);if(/^\$compid__/.test(s))o[l]=c;else{if(c===u)return"continue";if(he.call(n,s))if(e(c)!==e(u))o[l]=c;else if("object"!==e(c))o[l]=c;else{var p=w(c),f=w(u);if(p!==f)o[l]=c;else if(p&&f)c.length<u.length?o[l]=c:S(c,u,o,"".concat(l));else if(c&&u){var h=_(c);h&&Object.keys(u).some(function(e){if(void 0===c[e]&&void 0!==u[e])return h=!1,!0}),h?P(c,u,o,"".concat(l,".")):o[l]=c}else o[l]=c}else o[l]=c}})(s)}return o}function O(e){for(var t,n,o,r=decodeURIComponent,i=e.split("&"),a={},s=0,c=i.length;s<c;++s)if((o=i[s]).length){var u=o.indexOf("=");u<0?(t=r(o),n=""):(t=r(o.slice(0,u)),n=r(o.slice(u+1))),"string"==typeof a[t]&&(a[t]=[a[t]]),w(a[t])?a[t].push(n):a[t]=n}return a}function j(){return de+ve++}function x(){return String(me++)}function E(){return String(ge++)}function k(e,t){_e[e]=t}function R(e,t){var n=_e[e];return t&&delete _e[e],n}function T(e){return e in _e}function D(e,t,n){if(e.properties={},n){e.properties[$e]={type:null,value:null},e.properties[we]={type:null,value:null};var o=t.defaultParams||{};for(var r in o)o.hasOwnProperty(r)&&(e.properties[r]={type:null,value:null})}e.properties.compid={type:null,value:null,observer:function(e,o){var r=this;if(z.apply(this,[t,n]),o&&o!==e){var i=this.data.extraProps,a=this.$component;ye.observers[e]={component:a,ComponentClass:a.constructor};var s=W(a.constructor.defaultProps,ye.map[e],a.props,i||null);this.$component.props=s,pe(function(){r.$component._unsafeCallUpdate=!0,V(r.$component),r.$component._unsafeCallUpdate=!1})}}},e.properties.extraProps={type:null,value:null,observer:function(){var e=this;if(this.$component&&this.$component.__isReady){var n=W(t.defaultProps,{},this.$component.props,this.data.extraProps);this.$component.props=n,pe(function(){e.$component._unsafeCallUpdate=!0,V(e.$component),e.$component._unsafeCallUpdate=!1})}}}}function A(e,t){t.behaviors&&(e.behaviors=t.behaviors)}function U(e,t){t.options&&(e.options=t.options)}function L(e,t){var n=t.multipleSlots;n&&(e.options=i({},e.options,{multipleSlots:n}))}function M(e,t){for(var n in t)"function"==typeof t[n]&&(e[n]=t[n]);Object.getOwnPropertyNames(t).forEach(function(n){["arguments","caller","length","name","prototype"].indexOf(n)<0&&"function"==typeof t[n]&&(e[n]=t[n])})}function F(e,t){t[e]||(t[e]=function(t){t&&(t.preventDefault=function(){},t.stopPropagation=function(){},t.currentTarget=t.currentTarget||t.target||{},t.target&&Object.assign(t.target,t.detail),Object.assign(t.currentTarget,t.detail));var n=this.$component,o=n,r=e.indexOf(be)>-1,i=[],a=[],s=[],c=!1,u=t.currentTarget.dataset||{},l={},f=t.type.toLocaleLowerCase();if(Object.keys(u).forEach(function(e){var t=e.toLocaleLowerCase();if(/^e/.test(t)&&(t=t.replace(/^e/,"")).indexOf(f)>=0){var n=t.replace(f,"");/^(a[a-z]|so)$/.test(n)&&(l[n]=u[e])}}),t.detail&&t.detail.__arguments&&t.detail.__arguments.length>0&&(a=t.detail.__arguments),r){var h=null;"so"in l&&("this"!==l.so&&(h=l.so),c=!0,delete l.so),a.length>0&&(!c&&a[0]&&(o=a[0]),a.shift()),y(l)||(s=Object.keys(l).sort().map(function(e){return l[e]})),i=[h].concat(p(s),p(a),[t])}else"so"in l&&("this"!==l.so&&(o=l.so),c=!0,delete l.so),a.length>0&&(!c&&a[0]&&(o=a[0]),a.shift()),y(l)||(s=Object.keys(l).sort().map(function(e){return l[e]})),i=p(s).concat(p(a),[t]);return n[e].apply(o,i)})}function I(e,t,n){e.methods=e.methods||{};var o=e.methods;t.forEach(function(e){F(e,o)})}function W(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments.length>3?arguments[3]:void 0,r=Object.assign({},n,t);if(!y(e))for(var i in e)void 0===r[i]&&(r[i]=e[i]);return o&&(r=Object.assign({},r,o)),r}function q(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n={};for(var o in t)n[o]=o in e?e[o]:t[o];return n}function H(e,t,n){var o;if(n=n||[],"componentDidMount"===t){if(e.$$refs&&e.$$refs.length>0){var r={};e.$$refs.forEach(function(t){var n;n="component"===t.type?(n=e.$scope.selectComponent("#".concat(t.id)))?n.$component||n:null:wx.createSelectorQuery().in(e.$scope).select("#".concat(t.id)),ce.commitAttachRef(t,n,e,r,!0),t.target=n}),e.refs=Object.assign({},e.refs||{},r)}e.$$hasLoopRef&&(ce.Current.current=e,ce.Current.index=0,e._disableEffect=!0,e._createData(e.state,e.props,!0),e._disableEffect=!1,ce.Current.current=null)}if("componentWillUnmount"===t){var i=e.$scope.data.compid;i&&ye.delete(i)}e[t]&&"function"==typeof e[t]&&(o=e[t]).call.apply(o,[e].concat(p(n))),"componentWillMount"===t&&(e._dirty=!1,e._disable=!1,e.state=e.getState()),"componentWillUnmount"===t&&(e._dirty=!0,e._disable=!0,e.$router={params:{},path:""},e._pendingStates=[],e._pendingCallbacks=[],ce.detachAllRef(e))}function z(e,t){if(!this.$component.__isReady){if(this.$component.__isReady=!0,t)this.$component.$router.path=g();else{var n=this.data.compid;n&&(ye.observers[n]={component:this.$component,ComponentClass:e});var o=W(e.defaultProps,ye.map[n],this.$component.props,this.data.extraProps);this.$component.props=o}G(this.$component)}}function Q(e){var t=e.constructor.getDerivedStateFromProps,n=e.getSnapshotBeforeUpdate;return $(t)||$(n)}function N(e,t,n){var o,r=e.constructor.getDerivedStateFromProps;if($(r)){var i=r(t,n);b(i)?console.warn("getDerivedStateFromProps 没有返回任何内容，这个生命周期必须返回 null 或一个新对象。"):o=Object.assign({},n,i)}return o}function B(e,t,n){var o,r=e.getSnapshotBeforeUpdate;return $(r)&&(o=r.call(e,t,n)),o}function V(e){var t=e.props,n=e.__propTypes;if(Oe&&n){var o=e.constructor.name;if(b(o)){var r=e.constructor.toString().match(/^function\s*([^\s(]+)/);o=w(r)?r[0]:"Component"}}var i=e.prevProps||t;e.props=i,e.__mounted&&!0===e._unsafeCallUpdate&&!Q(e)&&e.componentWillReceiveProps&&(e._disable=!0,e.componentWillReceiveProps(t),e._disable=!1);var a=e.getState(),s=e.prevState||a,c=N(e,t,a);b(c)||(a=c);var u=!1;e.__mounted&&("function"!=typeof e.shouldComponentUpdate||e._isForceUpdate||!1!==e.shouldComponentUpdate(t,a)?!Q(e)&&$(e.componentWillUpdate)&&e.componentWillUpdate(t,a):u=!0),e.props=t,e.state=a,e._dirty=!1,e._isForceUpdate=!1,u||Y(e,i,s),e.prevProps=e.props,e.prevState=e.state}function G(e){var t=e.props;e.__componentWillMountTriggered||e._constructor&&e._constructor(t);var n=N(e,t,e.state);b(n)||(e.state=n),e._dirty=!1,e._disable=!1,e._isForceUpdate=!1,e.__componentWillMountTriggered||(e.__componentWillMountTriggered=!0,Q(e)||H(e,"componentWillMount")),Y(e,t,e.state),e.prevProps=e.props,e.prevState=e.state}function X(e){var t=e.constructor.contextType;if(t){var n=t.context,o=n.emitter;if(null===o)return void(e.context=n._defaultValue);e._hasContext||(e._hasContext=!0,o.on(function(t){return J(e)})),e.context=o.value}}function Y(t,n,o){var r=t.state,i=t.props,a=void 0===i?{}:i,s=r||{};if(t._createData&&(t.__isReady&&(X(t),ce.Current.current=t,ce.Current.index=0,ce.invokeEffects(t,!0)),s=t._createData(r,a)||s,t.__isReady&&(ce.Current.current=null)),s=Object.assign({},a,s),t.$usedState&&t.$usedState.length){var c={};t.$usedState.forEach(function(t){var n=ce.internal_safe_get(s,t);if(void 0!==n)if("object"===e(n)){if(y(n))return ce.internal_safe_set(c,t,{});y(n=C(n))||ce.internal_safe_set(c,t,n)}else ce.internal_safe_set(c,t,n)}),s=c}s.$taroCompReady=!0;var u,l=ce.getIsUsingDiff()?P(s,t.$scope.data):s,p=t.__mounted;p&&(u=B(t,n,o));var f=[];t._pendingCallbacks&&t._pendingCallbacks.length&&(f=t._pendingCallbacks,t._pendingCallbacks=[]);var h=function(){if(p&&(ce.invokeEffects(t),t.$$refs&&t.$$refs.length>0&&t.$$refs.forEach(function(e){if("component"===e.type){var n=t.$scope.selectComponent("#".concat(e.id));(n=n?n.$component||n:null)!==e.target&&(ce.commitAttachRef(e,n,t,t.refs),e.target=n)}}),t.$$hasLoopRef&&(ce.Current.current=t,ce.Current.index=0,t._disableEffect=!0,t._createData(t.state,t.props,!0),t._disableEffect=!1,ce.Current.current=null),$(t.componentDidUpdate)&&t.componentDidUpdate(n,o,u)),f.length)for(var e=f.length;--e>=0;)"function"==typeof f[e]&&f[e].call(t)};0===Object.keys(l).length?h():t.$scope.setData(l,h)}function J(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];e._isForceUpdate=t,!e._dirty&&(e._dirty=!0)&&1===je.push(e)&&pe(function(){K()})}function K(){var e,t=je;for(je=[];e=t.pop();)e._dirty&&V(e,!0)}function Z(e){"string"==typeof(e=e||{})&&(e={url:e});var t,n=e.success,o=e.fail,r=e.complete,i=new Promise(function(i,a){e.success=function(e){n&&n(e),i(e)},e.fail=function(e){o&&o(e),a(e)},e.complete=function(e){r&&r(e)},t=ke.request(e)});return i.abort=function(e){return e&&e(),t&&t.abort(),i},i}function ee(e){var t=Object.assign({},ce.onAndSyncApis,ce.noPromiseApis,ce.otherApis),n={navigateTo:!0,redirectTo:!0,reLaunch:!0};Object.keys(t).forEach(function(t){t in wx?ce.onAndSyncApis[t]||ce.noPromiseApis[t]?e[t]=function(){for(var e=arguments.length,n=new Array(e),o=0;o<e;o++)n[o]=arguments[o];var r=n.length,i=n.concat(),a=i[r-1];return a&&a.isTaroComponent&&a.$scope&&i.splice(r-1,1,a.$scope),wx[t].apply(wx,i)}:e[t]=function(e){for(var o=arguments.length,r=new Array(o>1?o-1:0),i=1;i<o;i++)r[i-1]=arguments[i];e=e||{};var a=null,s=Object.assign({},e);if("string"==typeof e){if(r.length){var c;return(c=wx)[t].apply(c,[e].concat(r))}return wx[t](e)}if("navigateTo"===t||"redirectTo"===t){var u=s.url?s.url.replace(/^\//,""):"";u.indexOf("?")>-1&&(u=u.split("?")[0]);var l=R(u);if(l){var p=new l;if(p.componentWillPreload){var f=j(),h=s.url.indexOf("?"),d=h>-1,v=O(d?s.url.substring(h+1,s.url.length):"");s.url+=(d?"&":"?")+"".concat("__preload_","=").concat(f),k(f,p.componentWillPreload(v)),k("$preloadComponent",p)}}}if(n[t]){var m=s.url=s.url||"",g=m.indexOf("?"),_=g>-1,y=O(_?m.substring(g+1,m.length):""),b=j();s.url+=(_?"&":"?")+"".concat("__key_","=").concat(b),k(b,y)}var $=new Promise(function(n,o){if(["fail","success","complete"].forEach(function(r){s[r]=function(i){e[r]&&e[r](i),"success"===r?n("connectSocket"===t?Promise.resolve().then(function(){return Object.assign(a,i)}):i):"fail"===r&&o(i)}}),r.length){var i;a=(i=wx)[t].apply(i,[s].concat(r))}else a=wx[t](s)});return"uploadFile"!==t&&"downloadFile"!==t||($.progress=function(e){return a&&a.onProgressUpdate(e),$},$.headersReceived=function(e){return a&&a.onHeadersReceived(e),$},$.abort=function(e){return e&&e(),a&&a.abort(),$}),$}:e[t]=function(){console.warn("微信小程序暂不支持 ".concat(t))}})}function te(e){var t=this.config||{},n=t.designWidth,o=void 0===n?750:n,r=t.deviceRatio,i=void 0===r?{640:1.17,750:1,828:.905}:r;if(!(o in i))throw new Error("deviceRatio 配置中不存在 ".concat(o," 的设置！"));return parseInt(e,10)/i[o]+"rpx"}function ne(){var e=wx.getSystemInfoSync().platform.toLowerCase();return"android"===e||"devtools"===e}function oe(e){var t=wx.cloud||{},n={};["init","database","uploadFile","downloadFile","getTempFileURL","deleteFile","callFunction","CloudID"].forEach(function(e){n[e]=t[e]}),e.cloud=n}function re(e){var t=wx.env||{},n={};["USER_DATA_PATH"].forEach(function(e){return n[e]=t[e]}),e.env=n}function ie(e){ee(e),e.request=Re.request.bind(Re),e.addInterceptor=Re.addInterceptor.bind(Re),e.cleanInterceptors=Re.cleanInterceptors.bind(Re),e.getCurrentPages=getCurrentPages,e.getApp=getApp,e.requirePlugin=requirePlugin,e.initPxTransform=ce.initPxTransform.bind(e),e.pxTransform=te.bind(e),e.canIUseWebp=ne,oe(e),re(e)}var ae="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var se,ce=require("../../taro/index.js"),ue=Object.is||function(e,t){return e===t?0!==e||1/e==1/t:e!==e&&t!==t},le=function(){function e(){t(this,e),this.cache=[],this.size=0}return o(e,[{key:"set",value:function(e,t){var n=this.cache.length;if(!n)return this.cache.push({k:e,v:t}),void(this.size+=1);for(var o=0;o<n;o++){var r=this.cache[o];if(r.k===e)return void(r.v=t)}this.cache.push({k:e,v:t}),this.size+=1}},{key:"get",value:function(e){var t=this.cache.length;if(t)for(var n=0;n<t;n++){var o=this.cache[n];if(o.k===e)return o.v}}},{key:"has",value:function(e){var t=this.cache.length;if(!t)return!1;for(var n=0;n<t;n++)if(this.cache[n].k===e)return!0;return!1}},{key:"delete",value:function(e){for(var t=this.cache.length,n=0;n<t;n++)if(this.cache[n].k===e)return this.cache.splice(n,1),this.size-=1,!0;return!1}},{key:"clear",value:function(){var e=this.cache.length;if(this.size=0,e)for(;e;)this.cache.pop(),e--}}]),e}(),pe=function(e){for(var t,n=arguments.length,o=new Array(n>1?n-1:0),r=1;r<n;r++)o[r-1]=arguments[r];e="function"==typeof e?(t=e).bind.apply(t,[null].concat(o)):e,(wx.nextTick?wx.nextTick:setTimeout)(e)},fe=Object.keys,he=Object.prototype.hasOwnProperty,de=(new Date).getTime().toString(),ve=1,me=0;try{se=new Map}catch(e){se=new le}var ge=0,_e={},ye=new(function(){function e(){t(this,e),r(this,"map",{}),r(this,"observers",{})}return o(e,[{key:"set",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0;if(t){n&&this.delete(n);var o=this.observers;this.map[t]||Object.defineProperty(this.map,t,{configurable:!0,get:function(){return this["__".concat(t)]},set:function(e){this["__".concat(t)]=e;var n=o[t]&&o[t].component,r=o[t]&&o[t].ComponentClass;if(n&&r&&n.__isReady){var i=n.$scope&&n.$scope.data&&n.$scope.data.extraProps||null,a=W(r.defaultProps,e,n.props,i);n.props=a,pe(function(){n._unsafeCallUpdate=!0,V(n),n._unsafeCallUpdate=!1})}}}),this.map[t]=e}}},{key:"delete",value:function(e){delete this.map[e],delete this.map["__".concat(e)],delete this.observers[e]}}]),e}()),be="funPrivate",$e="__key_",we="__preload_",Ce="preload",Se="$preloadComponent",Pe=["onPullDownRefresh","onReachBottom","onShareAppMessage","onShareTimeline","onPageScroll","onTabItemTap","onResize"],Oe="undefined"==typeof process||!process.env||!1,je=[],xe=function(){function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments.length>1?arguments[1]:void 0;t(this,n),r(this,"__computed",{}),r(this,"__props",{}),r(this,"__isReady",!1),r(this,"__mounted",!1),r(this,"context",{}),r(this,"_dirty",!0),r(this,"_disable",!0),r(this,"_isForceUpdate",!1),r(this,"_pendingStates",[]),r(this,"_pendingCallbacks",[]),r(this,"$componentType",""),r(this,"$router",{params:{},path:""}),r(this,"_afterScheduleEffect",!1),r(this,"_disableEffect",!1),r(this,"hooks",[]),r(this,"effects",[]),r(this,"layoutEffects",[]),this.state={},this.props=e,this.$componentType=o?"PAGE":"COMPONENT",this.$prefix=E(),this.isTaroComponent=this.$componentType&&this.$router&&this._pendingStates}return o(n,[{key:"_constructor",value:function(e){this.props=e||{}}},{key:"_init",value:function(e){this.$scope=e}},{key:"setState",value:function(e,t){e&&(this._pendingStates=this._pendingStates||[]).push(e),$(t)&&(this._pendingCallbacks=this._pendingCallbacks||[]).push(t),this._disable||J(this,t===ce.internal_force_update)}},{key:"getState",value:function(){var e=this,t=this._pendingStates,n=this.state,o=this.props,r=Object.assign({},n);if(delete r.__data,!t.length)return r;var i=t.concat();return this._pendingStates.length=0,i.forEach(function(t){$(t)&&(t=t.call(e,r,o)),Object.assign(r,t)}),r}},{key:"forceUpdate",value:function(e){$(e)&&(this._pendingCallbacks=this._pendingCallbacks||[]).push(e),this._isForceUpdate=!0,V(this)}},{key:"$preload",value:function(t,n){var o=R("preload")||{};if("object"===e(t))for(var r in t)o[r]=t[r];else o[t]=n;k("preload",o)}},{key:"__triggerPropsFn",value:function(e,t){var n=e.split("."),o="__event_"+n.shift();if(o in this){var r=t.shift();(n.length>0?ce.internal_safe_get(this[o],n.join(".")):this[o]).apply(r,t)}else{var i=e.toLocaleLowerCase(),a={__isCustomEvt:!0,__arguments:t};t.length>0&&(a.value=t.slice(1)),this.$scope.triggerEvent(i,a)}}}]),n}(),Ee=function(e){function n(){var e,o;t(this,n);for(var i=arguments.length,a=new Array(i),c=0;c<i;c++)a[c]=arguments[c];return o=l(this,(e=s(n)).call.apply(e,[this].concat(a))),r(u(u(o)),"isPureComponent",!0),o}return a(n,xe),o(n,[{key:"shouldComponentUpdate",value:function(e,t){return!v(this.props,e)||!v(this.state,t)}}]),n}(),ke={MAX_REQUEST:10,queue:[],pendingQueue:[],request:function(e){return this.queue.push(e),this.run()},run:function(){var t=this;if(this.queue.length)for(;this.pendingQueue.length<this.MAX_REQUEST;){var n=function(){var e=t.queue.shift(),n=e.success,o=e.fail;return e.success=function(){t.pendingQueue=t.pendingQueue.filter(function(t){return t!==e}),t.run();for(var o=arguments.length,r=new Array(o),i=0;i<o;i++)r[i]=arguments[i];n&&n.apply(e,r)},e.fail=function(){t.pendingQueue=t.pendingQueue.filter(function(t){return t!==e}),t.run();for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];o&&o.apply(e,r)},t.pendingQueue.push(e),{v:wx.request(e)}}();if("object"===e(n))return n.v}}},Re=new ce.Link(function(e){return Z(e.requestParams)}),Te={Component:xe,PureComponent:Ee,createApp:function(e){var t=new e,n={onLaunch:function(e){t.$app=this,t.$app.$router=t.$router={params:e},t.componentWillMount&&t.componentWillMount(),t.componentDidMount&&t.componentDidMount()},onShow:function(e){Object.assign(t.$router.params,e),t.componentDidShow&&t.componentDidShow()},onHide:function(){t.componentDidHide&&t.componentDidHide()},onError:function(e){t.componentDidCatchError&&t.componentDidCatchError(e)},onPageNotFound:function(e){t.componentDidNotFound&&t.componentDidNotFound(e)}};return Object.assign(n,t)},initNativeApi:ie,Events:ce.Events,eventCenter:ce.eventCenter,getEnv:ce.getEnv,createRef:ce.createRef,render:ce.render,ENV_TYPE:ce.ENV_TYPE,internal_safe_get:ce.internal_safe_get,internal_safe_set:ce.internal_safe_set,internal_inline_style:ce.internal_inline_style,createComponent:function(e,t){var n={},o=W(e.defaultProps),r=new e(o);r._constructor&&r._constructor(o);try{ce.Current.current=r,ce.Current.index=0,r.state=r._createData()||r.state}catch(e){t?console.warn("[Taro warn] 请给页面提供初始 `state` 以提高初次渲染性能！"):console.warn("[Taro warn] 请给组件提供一个 `defaultProps` 以提高初次渲染性能！"),console.warn(e)}var i={data:n=Object.assign({},n,r.props,r.state),created:function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t&&T(Se)?(this.$component=R(Se,!0),this.$component.$componentType="PAGE"):this.$component=new e({},t),this.$component._init(this),this.$component.render=this.$component._createData,this.$component.__propTypes=e.propTypes,Object.assign(this.$component.$router.params,n)},attached:function(){var n;if(t){var o={};if(n=T(this.data[$e]),o=n?Object.assign({},e.defaultParams,R(this.data[$e],!0)):q(this.data,e.defaultParams),T(Ce)){var r=R(Ce,!0);this.$component.$router.preload=r}Object.assign(this.$component.$router.params,o),T(this.data[we])?this.$component.$preloadData=R(this.data[we],!0):this.$component.$preloadData=null}!n&&t||z.apply(this,[e,t])},ready:function(){t||this.$component.__mounted||(this.$component.__mounted=!0,H(this.$component,"componentDidMount"))},detached:function(){var e=this.$component;H(e,"componentWillUnmount"),e.hooks.forEach(function(e){$(e.cleanup)&&e.cleanup()});var t=e.$$renderPropsEvents;w(t)&&t.forEach(function(e){return ce.eventCenter.off(e)})}};return t?(i.methods=i.methods||{},i.methods.onLoad=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.$component.__isReady||(Object.assign(this.$component.$router.params,n),z.apply(this,[e,t]))},i.methods.onReady=function(){this.$component.__mounted=!0,H(this.$component,"componentDidMount")},i.methods.onShow=function(){H(this.$component,"componentDidShow")},i.methods.onHide=function(){H(this.$component,"componentDidHide")},Pe.forEach(function(e){r[e]&&"function"==typeof r[e]&&(i.methods[e]=function(){var t=this.$component;if(t&&t[e]&&"function"==typeof t[e]){var n;return(n=t[e]).call.apply(n,[t].concat(Array.prototype.slice.call(arguments)))}})}),__wxRoute&&k(__wxRoute,e)):(i.pageLifetimes=i.pageLifetimes||{},i.pageLifetimes.show=function(){H(this.$component,"componentDidShow")},i.pageLifetimes.hide=function(){H(this.$component,"componentDidHide")},i.pageLifetimes.resize=function(){H(this.$component,"onResize")}),D(i,e,t),A(i,e),M(i,e),U(i,e),L(i,e),e.$$events&&I(i,e.$$events,t),e.externalClasses&&e.externalClasses.length&&(i.externalClasses=e.externalClasses),i},internal_get_original:ce.internal_get_original,handleLoopRef:ce.handleLoopRef(function(e,t,n){if(!e)return null;var o;return(o="component"===n?(o=e.selectComponent(t))?o.$component||o:null:wx.createSelectorQuery().in(e).select(t))||null}),propsManager:ye,interceptors:ce.interceptors,RefsArray:ce.RefsArray,genCompid:function(e,t){if(!ce.Current||!ce.Current.current||!ce.Current.current.$scope)return[];var n=se.get(e);if(t){var o=x();return se.set(e,o),[n,o]}var r=n||x();return!n&&se.set(e,r),[null,r]},useEffect:ce.useEffect,useLayoutEffect:ce.useLayoutEffect,useReducer:ce.useReducer,useState:ce.useState,useDidShow:ce.useDidShow,useDidHide:ce.useDidHide,usePullDownRefresh:ce.usePullDownRefresh,useReachBottom:ce.useReachBottom,usePageScroll:ce.usePageScroll,useResize:ce.useResize,useShareAppMessage:ce.useShareAppMessage,useShareTimeline:ce.useShareTimeline,useTabItemTap:ce.useTabItemTap,useRouter:ce.useRouter,useScope:ce.useScope,useRef:ce.useRef,useCallback:ce.useCallback,useMemo:ce.useMemo,useImperativeHandle:ce.useImperativeHandle,useContext:ce.useContext,createContext:ce.createContext,memo:ce.memo,shallowEqual:v,setIsUsingDiff:ce.setIsUsingDiff};ie(Te),exports.Taro=Te,exports.default=Te;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/npm/@tarojs/taro-weapp/dist/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/npm/@tarojs/taro-weapp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=require("./dist/index.js").default,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/npm/@tarojs/taro-weapp/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/npm/@tarojs/taro/dist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(t){return(e="function"==typeof Symbol&&"symbol"===He(Symbol.iterator)?function(e){return void 0===e?"undefined":He(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":void 0===e?"undefined":He(e)})(t)}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function n(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function r(e,t,r){return t&&n(e.prototype,t),r&&n(e,r),e}function o(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function i(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{},r=Object.keys(n);"function"==typeof Object.getOwnPropertySymbols&&(r=r.concat(Object.getOwnPropertySymbols(n).filter(function(e){return Object.getOwnPropertyDescriptor(n,e).enumerable}))),r.forEach(function(t){o(e,t,n[t])})}return e}function a(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&u(e,t)}function c(e){return(c=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function u(e,t){return(u=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e})(e,t)}function s(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Date.prototype.toString.call(Reflect.construct(Date,[],function(){})),!0}catch(e){return!1}}function f(e,t,n){return(f=s()?Reflect.construct:function(e,t,n){var r=[null];r.push.apply(r,t);var o=new(Function.bind.apply(e,r));return n&&u(o,n.prototype),o}).apply(null,arguments)}function l(e){return-1!==Function.toString.call(e).indexOf("[native code]")}function p(e){var t="function"==typeof Map?new Map:void 0;return(p=function(e){function n(){return f(e,arguments,c(this).constructor)}if(null===e||!l(e))return e;if("function"!=typeof e)throw new TypeError("Super expression must either be null or a function");if(void 0!==t){if(t.has(e))return t.get(e);t.set(e,n)}return n.prototype=Object.create(e.prototype,{constructor:{value:n,enumerable:!1,writable:!0,configurable:!0}}),u(n,e)})(e)}function h(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function d(e,t){return!t||"object"!==(void 0===t?"undefined":He(t))&&"function"!=typeof t?h(e):t}function g(e){return y(e)||v(e)||b()}function y(e){if(Array.isArray(e)){for(var t=0,n=new Array(e.length);t<e.length;t++)n[t]=e[t];return n}}function v(e){if(Symbol.iterator in Object(e)||"[object Arguments]"===Object.prototype.toString.call(e))return Array.from(e)}function b(){throw new TypeError("Invalid attempt to spread non-iterable instance")}function m(e,t){return null==e?void 0:e[t]}function x(e){var t=!1;if(null!=e&&"function"!=typeof e.toString)try{t=!!(e+"")}catch(e){}return t}function S(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function _(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function C(e){var t=-1,n=e?e.length:0;for(this.clear();++t<n;){var r=e[t];this.set(r[0],r[1])}}function w(e,t){for(var n=e.length;n--;)if(M(e[n][0],t))return n;return-1}function A(e,t){for(var n=0,r=(t=B(t,e)?[t]:E(t)).length;null!=e&&n<r;)e=e[R(t[n++])];return n&&n==r?e:void 0}function P(e){return!(!N(e)||O(e))&&(W(e)||x(e)?mt:it).test(D(e))}function k(e){if("string"==typeof e)return e;if(U(e))return At?At.call(e):"";var t=e+"";return"0"==t&&1/e==-1/0?"-0":t}function E(e){return kt(e)?e:Pt(e)}function I(e,t){var n=e.__data__;return j(t)?n["string"==typeof t?"string":"hash"]:n.map}function T(e,t){var n=m(e,t);return P(n)?n:void 0}function B(t,n){if(kt(t))return!1;var r=e(t);return!("number"!=r&&"symbol"!=r&&"boolean"!=r&&null!=t&&!U(t))||(Xe.test(t)||!Ze.test(t)||null!=n&&t in Object(n))}function j(t){var n=e(t);return"string"==n||"number"==n||"symbol"==n||"boolean"==n?"__proto__"!==t:null===t}function O(e){return!!gt&&gt in e}function R(e){if("string"==typeof e||U(e))return e;var t=e+"";return"0"==t&&1/e==-1/0?"-0":t}function D(e){if(null!=e){try{return yt.call(e)}catch(e){}try{return e+""}catch(e){}}return""}function L(e,t){if("function"!=typeof e||t&&"function"!=typeof t)throw new TypeError(Ge);var n=function n(){var r=arguments,o=t?t.apply(this,r):r[0],i=n.cache;if(i.has(o))return i.get(o);var a=e.apply(this,r);return n.cache=i.set(o,a),a};return n.cache=new(L.Cache||C),n}function M(e,t){return e===t||e!==e&&t!==t}function W(e){var t=N(e)?bt.call(e):"";return t==Ke||t==Ye}function N(t){var n=e(t);return!!t&&("object"==n||"function"==n)}function F(t){return!!t&&"object"===e(t)}function U(t){return"symbol"===e(t)||F(t)&&bt.call(t)==Je}function V(e){return null==e?"":k(e)}function $(t,n){var r=e(t);return!!(n=null==n?st:n)&&("number"==r||"symbol"!=r&&ft.test(t))&&t>-1&&t%1==0&&t<n}function q(e,t,n){"__proto__"==t?Object.defineProperty(e,t,{configurable:!0,enumerable:!0,value:n,writable:!0}):e[t]=n}function H(e,t,n){var r=e[t];vt.call(e,t)&&M(r,n)&&(void 0!==n||t in e)||q(e,t,n)}function Q(e,t,n,r){if(!N(e))return e;for(var o=(t=E(t,e)).length,i=o-1,a=-1,c=e;null!=c&&++a<o;){var u=R(t[a]),s=n;if(a!=i){var f=c[u];void 0===(s=r?r(f,u,c):void 0)&&(s=N(f)?f:$(t[a+1])?[]:{})}H(c,u,s),c=c[u]}return e}function G(e,t,n){var r=null==e?void 0:A(e,t);return void 0===r?n:r}function z(e,t,n){return null==e?e:Q(e,t,n)}function K(e){return e.replace(Et,Y)}function Y(e){return"-"+e.toLowerCase()}function J(t){return null!=t&&"object"===e(t)&&!1===Array.isArray(t)}function Z(e){if(null==e)return"";if("string"==typeof e)return e;if(null===e||void 0===e)return"";if(!J(e))throw new TypeError("style 只能是一个对象或字符串。");return Object.keys(e).map(function(t){return K(t).concat(":").concat(e[t])}).join(";")}function X(){return Tt||("undefined"!=typeof jd&&jd.getSystemInfo?(Tt=It.JD,It.JD):"undefined"!=typeof qq&&qq.getSystemInfo?(Tt=It.QQ,It.QQ):"undefined"!=typeof tt&&tt.getSystemInfo?(Tt=It.TT,It.TT):"undefined"!=typeof wx&&wx.getSystemInfo?(Tt=It.WEAPP,It.WEAPP):"undefined"!=typeof qa&&qa.getSystemInfo?(Tt=It.QUICKAPP,It.QUICKAPP):"undefined"!=typeof swan&&swan.getSystemInfo?(Tt=It.SWAN,It.SWAN):"undefined"!=typeof my&&my.getSystemInfo?(Tt=It.ALIPAY,It.ALIPAY):"undefined"!=typeof global&&global.__fbGenNativeModule?(Tt=It.RN,It.RN):"undefined"!=typeof window?(Tt=It.WEB,It.WEB):"Unknown environment")}function ee(e){return e===Object(e)&&"function"!=typeof e}function te(e){return null===Bt&&(Bt=X()),ee(e)?e[Bt===It.SWAN?"privateOriginal":"$original"]||e:e}function ne(){}function re(){return{current:null}}function oe(t,n,r,o){arguments.length>4&&void 0!==arguments[4]&&arguments[4]&&!n||("refName"in t&&t.refName?o[t.refName]=n:"fn"in t&&"function"==typeof t.fn?t.fn.call(r,n):t.fn&&"object"===e(t.fn)&&"current"in t.fn&&(t.fn.current=n))}function ie(t){t.$$refs&&t.$$refs.length>0&&(t.$$refs.forEach(function(n){"function"==typeof n.fn?n.fn.call(t,null):n.fn&&"object"===e(n.fn)&&"current"in n.fn&&(n.fn.current=null),"target"in n&&delete n.target}),t.refs={})}function ae(t){return function(n,r,o,i){if(!n)return null;var a=t(n,r,o),c=e(i);if("function"!==c&&"object"!==c)return console.warn("循环 Ref 只支持函数或 createRef()，当前类型为：".concat(c));"object"===c?i.current=a:"function"===c&&i.call(n.$component,a)}}function ce(e){var t=e.designWidth,n=void 0===t?700:t,r=e.deviceRatio,o=void 0===r?{640:1.17,750:1,828:.905}:r;this.config=this.config||{},this.config.designWidth=n,this.config.deviceRatio=o}function ue(e,t){return e===t?0!==e||1/e==1/t:e!==e&&t!==t}function se(e){return"function"==typeof e}function fe(e){return void 0===e}function le(e){return Array.isArray(e)}function pe(e){return fe(e)||null===e}function he(){return Ut}function de(e){Ut=Boolean(e)}function ge(){}function ye(e){if(null===exports.Current.current)throw new Error("invalid hooks call: hooks can only be called in a stateless component.");var t=exports.Current.current.hooks;return e>=t.length&&t.push({}),t[e]}function ve(e){se(e)&&(e=e());var t=ye(exports.Current.index++);return t.state||(t.component=exports.Current.current,t.state=[e,function(e){var n=se(e)?e(t.state[0]):e;t.state[0]!==n&&(t.state[0]=n,t.component._disable=!1,t.component.setState({},ge))}]),t.state}function be(e,t){var n=ye(exports.Current.index++);if(n.marked)n.callback=e;else{n.marked=!0,n.component=exports.Current.current,n.callback=e;var r=n.component,o=r[t];n.component[t]=function(){var e=n.callback;return o&&o.call.apply(o,[r].concat(Array.prototype.slice.call(arguments))),e&&e.call.apply(e,[r].concat(Array.prototype.slice.call(arguments)))}}}function me(e){be(e,"componentDidShow")}function xe(e){be(e,"componentDidHide")}function Se(e){be(e,"onPullDownRefresh")}function _e(e){be(e,"onReachBottom")}function Ce(e){be(e,"onPageScroll")}function we(e){be(e,"onResize")}function Ae(e){be(e,"onShareAppMessage")}function Pe(e){be(e,"onShareTimeline")}function ke(e){be(e,"onTabItemTap")}function Ee(){var e=ye(exports.Current.index++);return e.router||(e.component=exports.Current.current,e.router=e.component.$router),e.router}function Ie(){var e=ye(exports.Current.index++);return e.scope||(e.component=exports.Current.current,e.scope=e.component.$scope),e.scope}function Te(e,t,n){se(t)&&(t=t());var r=ye(exports.Current.index++);return r.state||(r.component=exports.Current.current,r.state=[fe(n)?t:n(t),function(t){r.state[0]=e(r.state[0],t),r.component._disable=!1,r.component.setState({},ge)}]),r.state}function Be(e,t){return!(!pe(e)&&!pe(t))||t.some(function(t,n){return!ue(t,e[n])})}function je(e,t){(t?e.effects:e.layoutEffects).forEach(function(e){se(e.cleanup)&&e.cleanup();var t=e.effect();se(t)&&(e.cleanup=t)}),t?e.effects=[]:e.layoutEffects=[]}function Oe(e){e._afterScheduleEffect||(e._afterScheduleEffect=!0,Vt.push(e),1===Vt.length&&Ft(function(){setTimeout(function(){Vt.forEach(function(e){e._afterScheduleEffect=!1,je(e,!0)}),Vt=[]},0)}))}function Re(e,t,n){var r=ye(exports.Current.index++);!exports.Current.current._disableEffect&&exports.Current.current.__isReady&&Be(r.deps,t)&&(r.effect=e,r.deps=t,n?(exports.Current.current.effects=exports.Current.current.effects.concat(r),Oe(exports.Current.current)):exports.Current.current.layoutEffects=exports.Current.current.layoutEffects.concat(r))}function De(e,t){Re(e,t,!0)}function Le(e,t){Re(e,t)}function Me(e){var t=ye(exports.Current.index++);return t.ref||(t.ref={current:e}),t.ref}function We(e,t){var n=ye(exports.Current.index++);return Be(n.deps,t)&&(n.deps=t,n.callback=e,n.value=e()),n.value}function Ne(e,t){return We(function(){return e},t)}function Fe(e,t,n){Le(function(){return se(e)?(e(t()),function(){return e(null)}):fe(e)?void 0:(e.current=t(),function(){delete e.current})},le(n)?n.concat([e]):void 0)}function Ue(e){var t=e.context,n=t.emitter;if(null===n)return t._defaultValue;var r=ye(exports.Current.index++);return fe(r.context)&&(r.context=!0,r.component=exports.Current.current,n.on(function(e){r.component&&(r.component._disable=!1,r.component.setState({}))})),n.value}function Ve(e){var t={emitter:null,_id:"__context_"+qt+++"__",_defaultValue:e};return{Provider:function(n){var r=t.emitter;r?r.set(n):t.emitter=new $t(e)},context:t}}function $e(t,n){if("object"!==e(t)&&"object"!==e(n))return t===n;if(null===t&&null===n)return!0;if(null===t||null===n)return!1;if(Ht(t,n))return!0;var r=t?Object.keys(t):[],o=n?Object.keys(n):[];if(r.length!==o.length)return!1;for(var i=0;i<r.length;i++){var a=r[i];if(!n.hasOwnProperty(a)||!Ht(t[a],n[a]))return!1}return!0}function qe(e,t){return e.prototype.shouldComponentUpdate=function(e){return se(t)?!t(this.props,e):!$e(this.props,e)},e}var He="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0}),"function"!=typeof Object.assign&&(Object.assign=function(e){if(null==e)throw new TypeError("Cannot convert undefined or null to object");for(var t=Object(e),n=1;n<arguments.length;n++){var r=arguments[n];if(null!=r)for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}),"function"!=typeof Object.defineProperties&&(Object.defineProperties=function(t,n){if("object"!==e(t)||null===t)throw new TypeError("bad obj");n=Object(n);for(var r=Object.keys(n),o=[],i=0;i<r.length;i++)o.push([r[i],function(t){function n(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function r(e){return"function"==typeof e}if("object"!==e(t)||null===t)throw new TypeError("bad desc");var o={};if(n(t,"enumerable")&&(o.enumerable=!!t.enumerable),n(t,"configurable")&&(o.configurable=!!t.configurable),n(t,"value")&&(o.value=t.value),n(t,"writable")&&(o.writable=!!t.writable),n(t,"get")){var i=t.get;if(!r(i)&&void 0!==i)throw new TypeError("bad get");o.get=i}if(n(t,"set")){var a=t.set;if(!r(a)&&void 0!==a)throw new TypeError("bad set");o.set=a}if(("get"in o||"set"in o)&&("value"in o||"writable"in o))throw new TypeError("identity-confused descriptor");return o}(n[r[i]])]);for(i=0;i<o.length;i++)Object.defineProperty(t,o[i][0],o[i][1]);return t});var Qe=function e(n){t(this,e),this.state={},this.props=n||{}},Ge="Expected a function",ze="__lodash_hash_undefined__",Ke="[object Function]",Ye="[object GeneratorFunction]",Je="[object Symbol]",Ze=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Xe=/^\w*$/,et=/^\./,nt=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,rt=/[\\^$.*+?()[\]{}|]/g,ot=/\\(\\)?/g,it=/^\[object .+?Constructor\]$/,at="object"===("undefined"==typeof global?"undefined":e(global))&&global&&global.Object===Object&&global,ct="object"===("undefined"==typeof self?"undefined":e(self))&&self&&self.Object===Object&&self,ut=at||ct||Function("return this")(),st=9007199254740991,ft=/^(?:0|[1-9]\d*)$/,lt=Array.prototype,pt=Function.prototype,ht=Object.prototype,dt=ut["__core-js_shared__"],gt=function(){var e=/[^.]+$/.exec(dt&&dt.keys&&dt.keys.IE_PROTO||"");return e?"Symbol(src)_1."+e:""}(),yt=pt.toString,vt=ht.hasOwnProperty,bt=ht.toString,mt=RegExp("^"+yt.call(vt).replace(rt,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),xt=ut.Symbol,St=lt.splice,_t=T(ut,"Map"),Ct=T(Object,"create"),wt=xt?xt.prototype:void 0,At=wt?wt.toString:void 0;S.prototype.clear=function(){this.__data__=Ct?Ct(null):{}},S.prototype.delete=function(e){return this.has(e)&&delete this.__data__[e]},S.prototype.get=function(e){var t=this.__data__;if(Ct){var n=t[e];return n===ze?void 0:n}return vt.call(t,e)?t[e]:void 0},S.prototype.has=function(e){var t=this.__data__;return Ct?void 0!==t[e]:vt.call(t,e)},S.prototype.set=function(e,t){return this.__data__[e]=Ct&&void 0===t?ze:t,this},_.prototype.clear=function(){this.__data__=[]},_.prototype.delete=function(e){var t=this.__data__,n=w(t,e);return!(n<0||(n==t.length-1?t.pop():St.call(t,n,1),0))},_.prototype.get=function(e){var t=this.__data__,n=w(t,e);return n<0?void 0:t[n][1]},_.prototype.has=function(e){return w(this.__data__,e)>-1},_.prototype.set=function(e,t){var n=this.__data__,r=w(n,e);return r<0?n.push([e,t]):n[r][1]=t,this},C.prototype.clear=function(){this.__data__={hash:new S,map:new(_t||_),string:new S}},C.prototype.delete=function(e){return I(this,e).delete(e)},C.prototype.get=function(e){return I(this,e).get(e)},C.prototype.has=function(e){return I(this,e).has(e)},C.prototype.set=function(e,t){return I(this,e).set(e,t),this};var Pt=L(function(e){e=V(e);var t=[];return et.test(e)&&t.push(""),e.replace(nt,function(e,n,r,o){t.push(r?o.replace(ot,"$1"):n||e)}),t});L.Cache=C;var kt=Array.isArray,vt=Object.prototype.hasOwnProperty,Et=/([A-Z])/g,It={WEAPP:"WEAPP",WEB:"WEB",RN:"RN",SWAN:"SWAN",ALIPAY:"ALIPAY",QUICKAPP:"QUICKAPP",TT:"TT",QQ:"QQ",JD:"JD"},Tt=null,Bt=null,jt=function(){function e(n){t(this,e),void 0!==n&&n.callbacks?this.callbacks=n.callbacks:this.callbacks={}}return r(e,[{key:"on",value:function(t,n,r){var o,i,a,c,u;if(!n)return this;for(t=t.split(e.eventSplitter),o=this.callbacks;i=t.shift();)(a=(u=o[i])?u.tail:{}).next=c={},a.context=r,a.callback=n,o[i]={tail:c,next:u?u.next:a};return this}},{key:"once",value:function(e,t,n){var r=this;return this.on(e,function o(){for(var i=arguments.length,a=new Array(i),c=0;c<i;c++)a[c]=arguments[c];t.apply(r,a),r.off(e,o,n)},n),this}},{key:"off",value:function(t,n,r){var o,i,a,c,u,s;if(!(i=this.callbacks))return this;if(!(t||n||r))return delete this.callbacks,this;for(t=t?t.split(e.eventSplitter):Object.keys(i);o=t.shift();)if(a=i[o],delete i[o],a&&(n||r))for(c=a.tail;(a=a.next)!==c;)u=a.callback,s=a.context,(n&&u!==n||r&&s!==r)&&this.on(o,u,s);return this}},{key:"trigger",value:function(t){var n,r,o,i,a;if(!(o=this.callbacks))return this;for(t=t.split(e.eventSplitter),a=[].slice.call(arguments,1);n=t.shift();)if(r=o[n])for(i=r.tail;(r=r.next)!==i;)r.callback.apply(r.context||this,a);return this}}]),e}();jt.eventSplitter=/\s+/;var Ot=function(e){function n(){var e,r,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t(this,n),r=d(this,(e=c(n)).call.apply(e,[this].concat(g(o)))),r.inited=!1,r}return a(n,p(Array)),r(n,[{key:"pushRefs",value:function(e){var t=this;this.inited||(e.forEach(function(e){return t.pushRef(e)}),this.inited=!0)}},{key:"pushRef",value:function(e){!this.find(function(t){return t.id===e.id})&&this.push(e)}}]),n}(),Rt=function(){function e(n){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;t(this,e),this.index=o,this.requestParams=n,this.interceptors=r}return r(e,[{key:"proceed",value:function(e){if(this.requestParams=e,this.index>=this.interceptors.length)throw new Error("chain 参数错误, 请勿直接修改 request.chain");var t=this._getNextInterceptor()(this._getNextChain()),n=t.catch(function(e){return Promise.reject(e)});return"function"==typeof t.abort&&(n.abort=t.abort),n}},{key:"_getNextInterceptor",value:function(){return this.interceptors[this.index]}},{key:"_getNextChain",value:function(){return new e(this.requestParams,this.interceptors,this.index+1)}}]),e}(),Dt=function(){function e(n){t(this,e),this.taroInterceptor=n,this.chain=new Rt}return r(e,[{key:"request",value:function(e){var t=this;return this.chain.interceptors=this.chain.interceptors.filter(function(e){return e!==t.taroInterceptor}),this.chain.interceptors.push(this.taroInterceptor),this.chain.proceed(i({},e))}},{key:"addInterceptor",value:function(e){this.chain.interceptors.push(e)}},{key:"cleanInterceptors",value:function(){this.chain=new Rt}}]),e}(),Lt=Object.freeze({timeoutInterceptor:function(e){var t,n=e.requestParams,r=new Promise(function(r,o){var i=setTimeout(function(){i=null,o(new Error("网络链接超时,请稍后再试！"))},n&&n.timeout||6e4);(t=e.proceed(n)).then(function(e){i&&(clearTimeout(i),r(e))}).catch(function(e){i&&clearTimeout(i),o(e)})});return"function"==typeof t.abort&&(r.abort=t.abort),r},logInterceptor:function(e){var t=e.requestParams,n=t.method,r=t.data,o=t.url;console.log("http ".concat(n||"GET"," --\x3e ").concat(o," data: "),r);var i=e.proceed(t),a=i.then(function(e){return console.log("http <-- ".concat(o," result:"),e),e});return"function"==typeof i.abort&&(a.abort=i.abort),a}}),Mt={onSocketOpen:!0,onSocketError:!0,onSocketMessage:!0,onSocketClose:!0,onBackgroundAudioPlay:!0,onBackgroundAudioPause:!0,onBackgroundAudioStop:!0,onNetworkStatusChange:!0,onAccelerometerChange:!0,onCompassChange:!0,onBluetoothAdapterStateChange:!0,onBluetoothDeviceFound:!0,onBLEConnectionStateChange:!0,onBLECharacteristicValueChange:!0,onBeaconUpdate:!0,onBeaconServiceChange:!0,onUserCaptureScreen:!0,onHCEMessage:!0,onGetWifiList:!0,onWifiConnected:!0,offWifiConnected:!0,offGetWifiList:!0,onDeviceMotionChange:!0,setStorageSync:!0,getStorageSync:!0,getStorageInfoSync:!0,removeStorageSync:!0,clearStorageSync:!0,getSystemInfoSync:!0,getExtConfigSync:!0,getLogManager:!0,onMemoryWarning:!0,reportMonitor:!0,reportAnalytics:!0,navigateToSmartGameProgram:!0,getFileSystemManager:!0,getLaunchOptionsSync:!0,onPageNotFound:!0,onError:!0,onAppShow:!0,onAppHide:!0,offPageNotFound:!0,offError:!0,offAppShow:!0,offAppHide:!0,onAudioInterruptionEnd:!0,onAudioInterruptionBegin:!0,onLocationChange:!0,offLocationChange:!0},Wt={stopRecord:!0,getRecorderManager:!0,pauseVoice:!0,stopVoice:!0,pauseBackgroundAudio:!0,stopBackgroundAudio:!0,getBackgroundAudioManager:!0,createAudioContext:!0,createInnerAudioContext:!0,createVideoContext:!0,createCameraContext:!0,createLivePlayerContext:!0,createLivePusherContext:!0,createMapContext:!0,canIUse:!0,startAccelerometer:!0,stopAccelerometer:!0,startCompass:!0,stopCompass:!0,hideToast:!0,hideLoading:!0,showNavigationBarLoading:!0,hideNavigationBarLoading:!0,createAnimation:!0,createSelectorQuery:!0,createOffscreenCanvas:!0,createCanvasContext:!0,drawCanvas:!0,hideKeyboard:!0,stopPullDownRefresh:!0,createIntersectionObserver:!0,nextTick:!0,getMenuButtonBoundingClientRect:!0,onWindowResize:!0,offWindowResize:!0,arrayBufferToBase64:!0,base64ToArrayBuffer:!0,getAccountInfoSync:!0,getUpdateManager:!0,createWorker:!0,createRewardedVideoAd:!0,createInterstitialAd:!0,getRealtimeLogManager:!0},Nt={uploadFile:!0,downloadFile:!0,connectSocket:!0,sendSocketMessage:!0,closeSocket:!0,chooseImage:!0,chooseMessageFile:!0,previewImage:!0,getImageInfo:!0,compressImage:!0,saveImageToPhotosAlbum:!0,startRecord:!0,playVoice:!0,setInnerAudioOption:!0,getAvailableAudioSources:!0,getBackgroundAudioPlayerState:!0,playBackgroundAudio:!0,seekBackgroundAudio:!0,chooseVideo:!0,saveVideoToPhotosAlbum:!0,loadFontFace:!0,saveFile:!0,getFileInfo:!0,getSavedFileList:!0,getSavedFileInfo:!0,removeSavedFile:!0,openDocument:!0,setStorage:!0,getStorage:!0,getStorageInfo:!0,removeStorage:!0,clearStorage:!0,navigateBack:!0,navigateTo:!0,redirectTo:!0,switchTab:!0,reLaunch:!0,startLocationUpdate:!0,startLocationUpdateBackground:!0,stopLocationUpdate:!0,getLocation:!0,chooseLocation:!0,openLocation:!0,getSystemInfo:!0,getNetworkType:!0,makePhoneCall:!0,scanCode:!0,setClipboardData:!0,getClipboardData:!0,openBluetoothAdapter:!0,closeBluetoothAdapter:!0,getBluetoothAdapterState:!0,startBluetoothDevicesDiscovery:!0,stopBluetoothDevicesDiscovery:!0,getBluetoothDevices:!0,getConnectedBluetoothDevices:!0,createBLEConnection:!0,closeBLEConnection:!0,getBLEDeviceServices:!0,getBLEDeviceCharacteristics:!0,readBLECharacteristicValue:!0,writeBLECharacteristicValue:!0,notifyBLECharacteristicValueChange:!0,startBeaconDiscovery:!0,stopBeaconDiscovery:!0,getBeacons:!0,setScreenBrightness:!0,getScreenBrightness:!0,setKeepScreenOn:!0,vibrateLong:!0,vibrateShort:!0,addPhoneContact:!0,getHCEState:!0,startHCE:!0,stopHCE:!0,sendHCEMessage:!0,startWifi:!0,stopWifi:!0,connectWifi:!0,getWifiList:!0,setWifiList:!0,getConnectedWifi:!0,startDeviceMotionListening:!0,stopDeviceMotionListening:!0,pageScrollTo:!0,showToast:!0,showLoading:!0,showModal:!0,showActionSheet:!0,setNavigationBarTitle:!0,setNavigationBarColor:!0,setTabBarBadge:!0,removeTabBarBadge:!0,showTabBarRedDot:!0,hideTabBarRedDot:!0,setTabBarStyle:!0,setTabBarItem:!0,showTabBar:!0,hideTabBar:!0,setTopBarText:!0,startPullDownRefresh:!0,canvasToTempFilePath:!0,canvasGetImageData:!0,canvasPutImageData:!0,setBackgroundColor:!0,setBackgroundTextStyle:!0,getSelectedTextRange:!0,hideHomeButton:!0,getExtConfig:!0,login:!0,checkSession:!0,authorize:!0,getUserInfo:!0,checkIsSupportFacialRecognition:!0,startFacialRecognitionVerify:!0,startFacialRecognitionVerifyAndUploadVideo:!0,faceVerifyForPay:!0,requestPayment:!0,showShareMenu:!0,hideShareMenu:!0,updateShareMenu:!0,getShareInfo:!0,chooseAddress:!0,addCard:!0,openCard:!0,openSetting:!0,getSetting:!0,getWeRunData:!0,navigateToMiniProgram:!0,navigateBackMiniProgram:!0,chooseInvoice:!0,chooseInvoiceTitle:!0,checkIsSupportSoterAuthentication:!0,startSoterAuthentication:!0,checkIsSoterEnrolledInDevice:!0,requestSubscribeMessage:!0,setEnableDebug:!0,getOpenUserInfo:!0,ocrIdCard:!0,ocrBankCard:!0,ocrDrivingLicense:!0,ocrVehicleLicense:!0,textReview:!0,textToAudio:!0,imageAudit:!0,advancedGeneralIdentify:!0,objectDetectIdentify:!0,carClassify:!0,dishClassify:!0,logoClassify:!0,animalClassify:!0,plantClassify:!0,setPageInfo:!0,getSwanId:!0,requestPolymerPayment:!0,navigateToSmartProgram:!0,navigateBackSmartProgram:!0,preloadSubPackage:!0},Ft="function"==typeof Promise?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ut=!0;exports.Current={current:null,index:0};var Vt=[],$t=function(){function e(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t(this,e),this.value=n,this.handlers=[]}return r(e,[{key:"on",value:function(e){this.handlers.push(e)}},{key:"off",value:function(e){this.handlers=this.handlers.filter(function(t){return t!==e})}},{key:"set",value:function(e){var t=this;ue(e,this.value)||(this.value=e,this.handlers.forEach(function(e){return e(t.value)}))}}]),e}(),qt=0,Ht=Object.is||function(e,t){return e===t?0!==e||1/e==1/t:e!==e&&t!==t};exports.eventCenter=new jt;var Qt={Component:Qe,Events:jt,eventCenter:exports.eventCenter,getEnv:X,ENV_TYPE:It,render:ne,internal_safe_get:G,internal_safe_set:z,internal_inline_style:Z,internal_get_original:te,internal_force_update:ge,noPromiseApis:Wt,onAndSyncApis:Mt,otherApis:Nt,initPxTransform:ce,createRef:re,commitAttachRef:oe,detachAllRef:ie,Link:Dt,interceptors:Lt,RefsArray:Ot,handleLoopRef:ae,Current:exports.Current,useEffect:De,useLayoutEffect:Le,useReducer:Te,useState:ve,useDidShow:me,useDidHide:xe,usePullDownRefresh:Se,useReachBottom:_e,usePageScroll:Ce,useResize:we,useShareAppMessage:Ae,useShareTimeline:Pe,useTabItemTap:ke,useRouter:Ee,useScope:Ie,useRef:Me,useCallback:Ne,useMemo:We,useImperativeHandle:Fe,invokeEffects:je,useContext:Ue,createContext:Ve,memo:qe,getIsUsingDiff:he,setIsUsingDiff:de};exports.Component=Qe,exports.Events=jt,exports.getEnv=X,exports.ENV_TYPE=It,exports.render=ne,exports.internal_safe_get=G,exports.internal_safe_set=z,exports.internal_inline_style=Z,exports.internal_get_original=te,exports.internal_force_update=ge,exports.noPromiseApis=Wt,exports.onAndSyncApis=Mt,exports.otherApis=Nt,exports.initPxTransform=ce,exports.createRef=re,exports.commitAttachRef=oe,exports.detachAllRef=ie,exports.Link=Dt,exports.interceptors=Lt,exports.RefsArray=Ot,exports.handleLoopRef=ae,exports.useEffect=De,exports.useLayoutEffect=Le,exports.useReducer=Te,exports.useState=ve,exports.useDidShow=me,exports.useDidHide=xe,exports.usePullDownRefresh=Se,exports.useReachBottom=_e,exports.usePageScroll=Ce,exports.useResize=we,exports.useShareAppMessage=Ae,exports.useShareTimeline=Pe,exports.useTabItemTap=ke,exports.useRouter=Ee,exports.useScope=Ie,exports.useRef=Me,exports.useCallback=Ne,exports.useMemo=We,exports.useImperativeHandle=Fe,exports.invokeEffects=je,exports.useContext=Ue,exports.createContext=Ve,exports.memo=qe,exports.getIsUsingDiff=he,exports.setIsUsingDiff=de,exports.default=Qt;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/npm/@tarojs/taro/dist/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/npm/@tarojs/taro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=require("./dist/index.js").default,module.exports.default=module.exports;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/npm/@tarojs/taro/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/npm/classnames/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};!function(){function e(){for(var n=[],r=0;r<arguments.length;r++){var i=arguments[r];if(i){var f=void 0===i?"undefined":t(i);if("string"===f||"number"===f)n.push(i);else if(Array.isArray(i)){if(i.length){var u=e.apply(null,i);u&&n.push(u)}}else if("object"===f){if(i.toString!==Object.prototype.toString&&!i.toString.toString().includes("[native code]")){n.push(i.toString());continue}for(var l in i)o.call(i,l)&&i[l]&&n.push(l)}}}return n.join(" ")}var o={}.hasOwnProperty;"undefined"!=typeof module&&module.exports?(e.default=e,module.exports=e):"function"==typeof define&&"object"===t(define.amd)&&define.amd?define("classnames",[],function(){return e}):window.classNames=e}();
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/npm/classnames/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatIcons=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],c={},i={1:"titleIcons",2:"underTitleIcons",3:"priceIcons",4:"underPriceIcons",5:"underCoverIcons",6:"floatingIcons",7:"beforePriceIcons",8:"bottomImageIcons",9:"footIcons",10:"uponPriceIcons",11:"coverImgIcon",12:"stockIcon"};return t&&t.length?t.forEach(function(r){var e=i[r];e&&(c[e]=[])}):Object.keys(i).forEach(function(r){var e=i[r];e&&(c[e]=[])}),n.forEach(function(e){var n=e.type,t=e.tpl,s=c[i[n]];if(s){var u=r.ICONS_TPL[t];if(u){var a=!0,f=Object.assign({},e),l=["url1","url2"],I=["urlsize1","urlsize2"];u.forEach(function(r){if(e[r]){if("2033"!==t&&"2055"!==t&&"2058"!==t&&!["8","9","11"].includes(n)&&l.includes(r)){var c=l.indexOf(r),i=e[I[c]],s=(0,o.parseImgUrl)(e[r],i);s?f[r]=s:a=!1}}else a=!1}),a&&s.push(f)}}}),(0,e._extends)({},c)},exports.formatPrice=function(r){var e=(arguments.length>1&&void 0!==arguments[1]&&arguments[1]?Number(r).toFixed(2):Number(r).toString()).split(".");return{intPrice:e[0],floatPrice:e[1]||""}},exports.formatColor=function(r){var o=/^#([0-9A-Fa-f]{2})?([0-9a-fA-F]{6})$/.exec(r),n=1,t=[];if(o)return o[1]&&(n=(parseInt(Number("0x"+o[1]),10)/255).toFixed(3)),o[2]&&(t=[0,2,4].map(function(r){var e=o[2].substring(r,r+2);return parseInt(Number("0x"+e),10)})),[].concat((0,e._toConsumableArray)(t),[n]).join(",")};var r=require("../constant/icons-tpl.js"),e=require("../common.js"),o=require("./util.js");
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.ReportObserverBase=exports.ReportPageRender=void 0;var r=require("./var.js");Object.keys(r).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return r[e]}})});var t=require("./report-pps.js");Object.keys(t).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return t[e]}})});var o=require("./report-ptag.js");Object.keys(o).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return o[e]}})});var u=require("./report-speed.js");Object.keys(u).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return u[e]}})});var n=require("./report-ump.js");Object.keys(n).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return n[e]}})});var s=require("./util.js");Object.keys(s).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return s[e]}})});var a=require("./format.js");Object.keys(a).forEach(function(e){"default"!==e&&"__esModule"!==e&&Object.defineProperty(exports,e,{enumerable:!0,get:function(){return a[e]}})});var f=e(require("./report-page-render.js")),c=e(require("./report-observer.js"));exports.ReportPageRender=f.default,exports.ReportObserverBase=c.default;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-observer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return"report-observer-id-"+Math.floor(1e8*Math.random())}function e(){return"report-observer-classname-"+Math.floor(1e8*Math.random())}function i(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments[1],i=t.ptag,r=t.pps,o=t.ext,n=void 0===o?{}:o,p=t.reportData,l=void 0===p?{}:p,a=n.source,c=n.rp;return(0,s._extends)({},l,{report_url:"click"===e?n.click_url||t.click_url:n.expose_url||t.expose_url,source:a,ptag:i,pps:r},c,{ext:c})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.keyReportClassName=exports.keyReportId=void 0,exports.getPinlikeReportData=i;var s=require("../common.js"),r=exports.keyReportId="__keyReportId",o=exports.keyReportClassName="__keyReportClassName",n=function(){function n(t){var e=t.scope,i=t.datas,r=t.onClick,o=t.onExpose,p=t.type,l=void 0===p?"all":p;(0,s._classCallCheck)(this,n),this.__datasMap={},this.__reportedMap={},this.__scope=e,this.onExpose=o,this.onClick=r,this.type=l,this.reportClassName=null,this.__observer=null,this.ptagClick=null,this.ptagExpose=null,this.pinlikeClick=null,this.pinlikeExpose=null,this.__isInit=!1,Array.isArray(i)&&(this.__scope||"function"==typeof IntersectionObserver)&&this.__init(i)}return(0,s._createClass)(n,[{key:"__init",value:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=e();this.reportClassName=s,this.__datasMap=i.filter(function(t){return t&&t instanceof Object}).reduce(function(e,i){if(i instanceof Object){var n=t();i[r]=n,i[o]=s,e[n]=i}return e},{}),this.__isInit=!0}},{key:"observe",value:function(){var t=this;this.__isInit&&setTimeout(function(){t.__createObserver()},0)}},{key:"clean",value:function(){this.__datasMap={},this.__reportedMap={},this.__scope=null,this.onExpose=null,this.onClick=null,this.type=null,this.reportClassName=null,this.ptagClick=null,this.ptagExpose=null,this.pinlikeClick=null,this.pinlikeExpose=null,this.__isInit=!1,this.__observer&&(this.__observer.disconnect(),this.__observer=null)}},{key:"reportClick",value:function(t){this.__reportClick(t)}},{key:"reportExpose",value:function(t){this.__reportExpose(t)}},{key:"__reportClick",value:function(t){var e=this.__datasMap[t];if(e){if("all"===this.type||"ptag"===this.type){var s=e.ptag,r=e.trace;s&&"function"==typeof this.ptagClick&&this.ptagClick({ptag:s,trace:r})}if(("all"===this.type||"pinlike"===this.type)&&e&&"function"==typeof this.pinlikeClick){var o=i(e,"click");this.pinlikeClick(o)}return"function"==typeof this.onClick&&this.onClick(e),e}}},{key:"__reportExpose",value:function(t){var e=!!this.__reportedMap[t],s=this.__datasMap[t];if(t&&!e&&s){var r=s.ptag,o=s.trace;if(r&&"function"==typeof this.ptagExpose&&this.ptagExpose({ptag:r,trace:o}),s&&"function"==typeof this.pinlikeExpose){var n=i(s,"expose");this.pinlikeExpose(n)}return this.__reportedMap[t]=!0,"function"==typeof this.onExpose&&this.onExpose(s),s}}},{key:"__createObserver",value:function(){}}]),n}();exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-observer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-page-render.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("./report-speed.js"),t=require("../common.js"),r=require("./report-ump.js"),n=function(){function n(e){var r=e.speedPoints,o=e.umpKey,s=e.renderSpeedStandard,i=e.reportUMP;(0,t._classCallCheck)(this,n),this._speedPoints=r,this._umpKey=o,this._renderSpeedStandard=s,this._reportUMP=i,this._reportTimer=null,this.reset()}return(0,t._createClass)(n,[{key:"reset",value:function(){this._componentIdMap={},this._componentCount=0,this._renderCount=0}},{key:"register",value:function(e){this._componentIdMap[e]||(this._componentIdMap[e]="registered",this._componentCount++)}},{key:"onRender",value:function(e){e?"rendered"!==this._componentIdMap[e]&&(this._componentIdMap[e]="rendered",this._renderCount++,this.calculateRenderCount()):console.log("=====> 页面渲染测速子组件 componentId 为空",this._componentIdMap)}},{key:"onEmpty",value:function(e){this.onRender(e),console.log("=====> "+e+" 组件数据为空或异常")}},{key:"calculateRenderCount",value:function(){var t=this;this._renderCount===this._componentCount&&(this._reportTimer&&(clearTimeout(this._reportTimer),this._reportTimer=null),(0,e.markSpeed)(this._speedPoints),this._reportTimer=setTimeout(function(){var n=(0,e.getSpeed)(t._speedPoints);(0,e.reportSpeed)(),n>t._renderSpeedStandard?t._reportUMP(t._umpKey,r.UMP_REPORT_CODE.fail,"render 测速不达标！"):t._reportUMP(t._umpKey,r.UMP_REPORT_CODE.success,"render 测速合格！")},500))}}]),n}();exports.default=n;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-page-render.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-pps.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportPps=function(t,s){if(t){var o={pps:(0,r.decode)(t)};s&&(o.type=s),(0,e.request)({method:"GET",url:"https://wq.jd.com/mcoss/rpds/report",data:o,priority:"REPORT"}).then(function(){console.log("pps 点击上报成功")}).catch(function(){console.warn("pps 点击上报失败")})}};var e=require("../base/request.weapp.js"),r=require("./util.js");
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-pps.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-ptag.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.addPtagBatchExposure=function(t){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t&&(Array.isArray(t)?r=r.concat(t.map(function(t){return t instanceof Object?(0,e._extends)({},t,{ptag:t.ptag,trace:t.trace||""}):"string"==typeof t?{ptag:t}:void 0}).filter(function(t){return!!t})):t instanceof Object?r.push((0,e._extends)({},t,{ptag:t.ptag,trace:t.trace||""})):"string"==typeof t&&r.push((0,e._extends)({},a,{ptag:t,trace:a.trace||""})),n())},exports.clearPtagList=function(){r=[]},exports.addPtag=function(r){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=a.default.getSync("toptab_status"),c="1"===s||"2"===s?{tab_status:s}:{};if(r instanceof Object){var o=(0,e._extends)({},r),i=o.ptag,p=o.trace;delete o.ptag,delete o.trace,t.ReportManager.addPtag(i,(0,e._extends)({},o,{trace:p||"0"},c))}else if("string"==typeof r){var u=n.trace;delete n.trace,t.ReportManager.addPtag(r,(0,e._extends)({},n,{trace:u||"0"},c))}};var t=require("../base/report_manager.weapp.js"),e=require("../common.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../base/localstorage.weapp.js")),r=[],n=(0,require("./util.js").throttleTail)(function(){var n=r.splice(0,60);if(n.length){var s=a.default.getSync("toptab_status"),c="1"===s||"2"===s?{tab_status:s}:{},o=n.map(function(t){return t.ptag}),i=n.map(function(t){return t.trace||"0"});t.ReportManager.addPtagExposure(o.join("_"),(0,e._extends)({},c,{trace:i.join("_"),click_type:1}))}},300);
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-ptag.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-speed.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.createSpeed=function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"1737";r=new e.Speed(o)},exports.markSpeed=function(e){Number.isNaN(+e)||r&&r.mark(e)},exports.getSpeed=function(e){if(!Number.isNaN(+e))return r?r.get(e):void 0},exports.reportSpeed=function(e){r&&r.report(e)},exports.reportSpeedAlone=function(r){var o=r.pid,t=void 0===o?"1737":o,p=r.pointsData,n=r.option,i={};p.forEach(function(e,r){void 0!==e&&(i["s"+r]=e)}),e.Speed.reportAlone(t,i,n)};var e=require("../base/fe_report.weapp.js"),r=null;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-speed.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/report-ump.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.UMP_REPORT_CODE=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../base/wxcontext.weapp.js")),i=require("../base/config-api.weapp.js");exports.UMP_REPORT_CODE=function(){var r=e.default.JD.device.scene;"jdm"!==r&&"mobile"!==r||(r="m"),"weixin"!==r||(0,i.isJingXi)()||(r="xcx_gw");var s=["weixin","qq","jdapp","jdpingou","m","xcx_gw","wxapp"].indexOf(r),n=-1!==s?2*s:8;return{success:n,fail:n+1}}();
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/report-ump.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,r){if("string"!=typeof e)return"";if(0===e.indexOf("data:image")&&-1!=e.indexOf("base64"))return e;if(/\.gif/i.test(e))return e;if(!/jfs\//.test(e)||!/(m|img\d{2})\.360buyimg\.com/.test(e)||!/\.(jpg|jpeg|png|webp)/.test(e))return e;var n="!cc_"+t+"x"+r;return/!cc_(\d)+x(\d)+/.test(e)?e=e.replace(/!cc_(\d)+x(\d)+/,n):e.endsWith(".webp")?e=""+(e=e.replace(/(.*).webp/,"$1"))+n+".webp":e+=n,e}function r(e,r,n,o){if(e){var a=(e=e.toLowerCase()).match(/((?:(?!(jpg|jpeg|png|webp|gif)).)*(jpg|jpeg|png|webp|gif))/);e=a&&a[0]||e;var u=void 0;return u=i.default.JD.img.getImgUrl(e,r,n),o&&(u=t(u,r,n)),u}}function n(){var e=new Date;return e.getFullYear()+"-"+(e.getMonth()+1)+"-"+e.getDate()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isAndroidH5=exports.SYS_INFO=void 0,exports.decode=function(e){try{return decodeURIComponent(e)}catch(t){return e}},exports.compareVersion=function(e,t){for(var r=e.split("."),n=t.split("."),o=Math.max(r.length,n.length);r.length<o;)r.push("0");for(;n.length<o;)n.push("0");for(var i=0;i<o;i++){var a=parseInt(r[i]),u=parseInt(n[i]);if(a>u)return 1;if(a<u)return-1}return 0},exports.getImgUrl=r,exports.parseImgUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];if(e){if(u[e])return u[e];var i=t?/(\d+)x(\d+)/:/s(\d+)x(\d+)_jfs/,a=t?t.match(i):e.match(i);if(a){var s=+a[1],p=+a[2];if(s&&p){var f={src:r(e,s,p),width:n?o.default.pxTransform(s):s,height:n?o.default.pxTransform(p):p};return u[e]=f,f}}}},exports.addUrlParam=function(e,t){var r={};for(var n in t)t.hasOwnProperty(n)&&void 0!==t[n]&&(r[n]=t[n]);return i.default.JD.url.addUrlParam(e,r)},exports.getRealPx=function(e){var t=void 0;return t=s.windowWidth,10*Number(Number(e*t/750).toFixed(1))/10},exports.isHuaweiXcx=function(){return s.brand&&-1!==s.brand.indexOf("HUAWEI")},exports.isAndroid=function(){return s.system&&/android/i.test(s.system)},exports.throttle=function(e,t){var r=0;return function(){var n=Date.now();if(!(n-r<t))return r=n,e.apply(this,arguments)}},exports.throttleTail=function(e,t){var r=Date.now(),n=null;return function(){var o=this,i=Date.now(),a=arguments;i-r<t&&n&&clearTimeout(n),n=setTimeout(function(){n=null,e.apply(o,a)},t),r=i}},exports.getNowDate=n,exports.checkIsShowToday=function(e){return new Promise(function(t){var r=!1;a.default.get(e).then(function(e){r=!(!e||n()!==e),t(r)}).catch(function(){t(r)})})};var o=e(require("../npm/@tarojs/taro-weapp/index.js")),i=e(require("../base/wxcontext.weapp.js")),a=e(require("../base/localstorage.weapp.js")),u={},s=exports.SYS_INFO=o.default.getSystemInfoSync();exports.isAndroidH5=!1;
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/taro-recommend-my/utils/var.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.scene=exports.events=void 0;var t=e(require("../npm/@tarojs/taro-weapp/index.js")),n=e(require("../base/wxcontext.weapp.js")),r=require("../base/config-api.weapp.js");exports.events={on:function(){var e;return(e=t.default.getApp().event).on.apply(e,arguments)},once:function(){var e;return(e=t.default.getApp().event).once.apply(e,arguments)},off:function(){var e;return(e=t.default.getApp().event).off.apply(e,arguments)},trigger:function(){var e;return(e=t.default.getApp().event).emit.apply(e,arguments)}},exports.scene=function(){var e=n.default.JD.device.scene;return"mobile"===e||"jdm"===e?e="m":"weixin"!==e||(0,r.isJingXi)()||(e="gwwxapp"),e}();
},{isPage:false,isComponent:false,currentFile:'pages/taro-recommend-my/utils/var.js'});$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[6],[[7],[3,'actives']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'] = [$gwx5_XC_0, './pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml'] = $gwx5_XC_0( './pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/act-rank/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),s=t(n),i=t(require("../../../../base/goto.weapp.js")),a=require("../../report.js"),c=t(require("../goods/base/index.js")),p=s.default.getSystemInfoSync(),u=(o=e=function(t){function e(){var t,o,n,s;(0,r._classCallCheck)(this,e);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(a))),n.$usedState=["anonymousState__temp","actives","clsPromotion","title","data"],n.reported=!1,n.customComponents=[],s=o,(0,r._possibleConstructorReturn)(n,s)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var t=this;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".act-rank",callback:function(e){var o=e.intersectionRatio,r=(void 0===o?0:o)>.5,n=t.props.data,s=n.content,i=void 0===s?[]:s,c=n.extraProps,p=void 0===c?{}:c,u=i.map(function(t){return t.ptag}),l=p.index;r&&u.length&&!t.reported&&(a.ReportManager.addPtagExposure(u.join("_"),{position:l}),t.reported=!0,t.intersectionObserver.disconnect(),t.intersectionObserver=null)}}))}},{key:"gotoDetailPage",value:function(t){var e=this.props.data,o=e.extraProps,r=void 0===o?{}:o,n=(e.content||[]).find(function(e){return e.id===t});if(n){var s=n.ptag,c=n.link,p=r.index;a.ReportManager.addPtag(s,{position:p}),(0,i.default)(c,{ptag:s})}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var t=this.__props.data,e=void 0===t?{}:t,o=e.content,r=void 0===o?[]:o,s=e.bg_img,i=e.sub_name,a={backgroundImage:"url("+s},c=(p||{}).platform,u="act-rank__item--promotion "+("android"===(void 0===c?"android":c)?"android":"ios"),l=r.length?(0,n.internal_inline_style)(a):null;return Object.assign(this.__state,{anonymousState__temp:l,actives:r,clsPromotion:u,title:i}),this.__state}}]),e}(c.default),e.$$events=["gotoDetailPage"],e.defaultProps={data:{}},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/act-rank/index",o);exports.default=u,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(u));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/act-rank/index.js");$gwx5_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_1 || [];
function gz$gwx5_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderText'])
Z([3,'renderIconText'])
Z([3,'renderDoublePrice'])
Z([3,'renderIcon'])
Z([[7],[3,'anonymousState__temp7']])
Z([[10],[[7],[3,'_$_$anonymousState__temp']]])
Z(z[0])
Z([[7],[3,'anonymousState__temp8']])
Z([[10],[[7],[3,'_$_$anonymousState__temp2']]])
Z(z[1])
Z([[7],[3,'anonymousState__temp9']])
Z([[10],[[7],[3,'_$_$anonymousState__temp3']]])
Z(z[2])
Z([[2,'==='],[1,'2006'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2005'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2009'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2008'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2014'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2019'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2020'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2055'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2056'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[2,'==='],[1,'2062'],[[6],[[7],[3,'icon']],[3,'tpl']]])
Z([[6],[[7],[3,'icon']],[3,'txt2']])
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'cls']])
Z([[7],[3,'showPrice']])
Z([3,'index'])
Z([3,'icon'])
Z([[7],[3,'loopArray8']])
Z([3,'$loopState__temp17'])
Z([[10],[[6],[[7],[3,'icon']],[3,'$loopState__temp11']]])
Z(z[3])
Z(z[26])
Z([3,'price'])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[7],[3,'loopArray9']])
Z([3,'$loopState__temp19'])
Z([[10],[[6],[[7],[3,'icon']],[3,'$loopState__temp13']]])
Z(z[3])
Z([[2,'!'],[[7],[3,'showPrice']]])
Z(z[27])
Z(z[28])
Z([[7],[3,'loopArray10']])
Z([3,'$loopState__temp21'])
Z([[10],[[6],[[7],[3,'icon']],[3,'$loopState__temp15']]])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_1=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml'];d_[x[0]]={}
d_[x[0]]["renderText"]=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var b=x[0]+':renderText'
r.wxVkey=b
gg.f=$gdc(f_["./pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderIconText"]=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var b=x[0]+':renderIconText'
r.wxVkey=b
gg.f=$gdc(f_["./pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderDoublePrice"]=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var b=x[0]+':renderDoublePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderIcon"]=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var b=x[0]+':renderIcon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,4,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,6,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],4,90)
}
else if(_oz(z,7,e,s,gg)){oB.wxVkey=2
var hG=_v()
_(oB,hG)
var oH=_oz(z,9,e,s,gg)
var cI=_gd(x[0],oH,e_,d_)
if(cI){
var oJ=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
hG.wxXCkey=3
cI(oJ,oJ,hG,gg)
gg.f=cur_globalf
}
else _w(oH,x[0],4,217)
}
else if(_oz(z,10,e,s,gg)){oB.wxVkey=3
var lK=_v()
_(oB,lK)
var aL=_oz(z,12,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],4,349)
}
else{oB.wxVkey=4
var bO=_v()
_(oB,bO)
if(_oz(z,13,e,s,gg)){bO.wxVkey=1
}
else if(_oz(z,14,e,s,gg)){bO.wxVkey=2
}
else if(_oz(z,15,e,s,gg)){bO.wxVkey=3
}
else if(_oz(z,16,e,s,gg)){bO.wxVkey=4
}
else if(_oz(z,17,e,s,gg)){bO.wxVkey=5
}
else if(_oz(z,18,e,s,gg)){bO.wxVkey=6
}
else if(_oz(z,19,e,s,gg)){bO.wxVkey=7
}
else if(_oz(z,20,e,s,gg)){bO.wxVkey=8
}
else if(_oz(z,21,e,s,gg)){bO.wxVkey=9
}
else if(_oz(z,22,e,s,gg)){bO.wxVkey=10
var oP=_v()
_(bO,oP)
if(_oz(z,23,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
bO.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_1_1()
var fE=_v()
_(r,fE)
if(_oz(z,24,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',25,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,26,e,s,gg)){hG.wxVkey=1
var lK=_v()
_(hG,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
var oR=_oz(z,32,eN,tM,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,31,eN,tM,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],5,268)
return bO
}
lK.wxXCkey=2
_2z(z,29,aL,e,s,gg,lK,'icon','index','$loopState__temp17')
}
var oH=_v()
_(cF,oH)
if(_oz(z,33,e,s,gg)){oH.wxVkey=1
var hU=_n('slot')
_rz(z,hU,'name',34,e,s,gg)
_(oH,hU)
}
var cI=_v()
_(cF,cI)
if(_oz(z,35,e,s,gg)){cI.wxVkey=1
var oV=_v()
_(cI,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
var b3=_oz(z,41,lY,oX,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,40,lY,oX,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],5,619)
return aZ
}
oV.wxXCkey=2
_2z(z,38,cW,e,s,gg,oV,'icon','index','$loopState__temp19')
}
var oJ=_v()
_(cF,oJ)
if(_oz(z,42,e,s,gg)){oJ.wxVkey=1
var o6=_v()
_(oJ,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_v()
_(o0,oBB)
var lCB=_oz(z,48,h9,c8,gg)
var aDB=_gd(x[0],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,47,h9,c8,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[0],5,943)
return o0
}
o6.wxXCkey=2
_2z(z,45,f7,e,s,gg,o6,'icon','index','$loopState__temp21')
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(fE,cF)
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml'] = [$gwx5_XC_1, './pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml'] = $gwx5_XC_1( './pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,r,o=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),a=t(n),i=t(require("../../../../npm/classnames/index.js")),l=require("../../../../utils/index.js"),s=t(require("./type.js")),_={},u=(r=e=function(t){function e(){var t,r,n,a;(0,o._classCallCheck)(this,e);for(var i=arguments.length,l=Array(i),s=0;s<i;s++)l[s]=arguments[s];return r=n=(0,o._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(l))),n.$usedState=["loopArray8","loopArray9","loopArray10","cls","before","showPrice","after","icons","silverType","renderPrice"],n.customComponents=[],a=r,(0,o._possibleConstructorReturn)(n,a)}return(0,o._inherits)(e,t),(0,o._createClass)(e,[{key:"_constructor",value:function(t){(0,o._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new a.default.RefsArray}},{key:"parseImageSize",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e={};if(!t)return e;if(_[t])return _[t];if(/^(\d*)(\*|x)(\d*)$/.test(t)){var r=RegExp.$1,o=RegExp.$3;+r>0&&+o>0&&(_[t]=e={width:a.default.pxTransform(r),height:a.default.pxTransform(o),intWidth:r,intHeight:o})}return e}},{key:"formatByTpl",value:function(t){if(t=(0,o._extends)({},t),["2002","2006","2007","2010","2017","2021","2022","2023","2054","2055","2061","2062"].includes(t.tpl))return Object.assign(t,this.parseImageSize(t.urlsize1));if(["2014"].includes(t.tpl)){var e=this.parseImageSize(t.urlsize1);return Object.assign(t,{url1:(0,o._extends)({url:(0,l.getImgUrl)(t.url1,e.intWidth)},e),url2:(0,o._extends)({url:t.url2},this.parseImageSize(t.urlsize2))})}if(["2020"].includes(t.tpl)){var r=String(t.txt4).replace(/¥|￥/,"").split(/\./),n=(0,o._slicedToArray)(r,2),a=n[0],i=n[1],s=void 0===i?"":i;return Object.assign(t,{intPrice:a,cents:s})}return t}},{key:"_createTextData",value:function(t){return function(t){var e=(0,o._extends)({},t.txt1color&&{color:t.txt1color});return{anonymousState__temp:(0,n.internal_inline_style)(e),icon:t}}}},{key:"_createIconTextData",value:function(t){return function(t){var e=(0,o._extends)({},t.txt1color&&{color:t.txt1color});return{anonymousState__temp2:(0,n.internal_inline_style)(e),icon:t}}}},{key:"_createDoublePriceData",value:function(t){return function(t){var e=(0,o._extends)({},t.txt1color&&{color:t.txt1color});return{anonymousState__temp3:(0,n.internal_inline_style)(e),icon:t}}}},{key:"_createIconData",value:function(t){var e=this;return function(r){var o,n,a;r=e.formatByTpl(r);var i=["2001","2003","2004","2011","2012","2025"].includes(r.tpl);i&&(o=void 0,o=e._createTextData(t+"bgzzzzzzzz")(r));var l=["2002","2007","2021","2022","2023","2061"].includes(r.tpl);l&&(n=void 0,n=e._createIconTextData(t+"bhzzzzzzzz")(r));var s=["2010","2017","2054"].includes(r.tpl);return s&&(a=void 0,a=e._createDoublePriceData(t+"bizzzzzzzz")(r)),{anonymousState__temp7:i,anonymousState__temp8:l,anonymousState__temp9:s,_$_$anonymousState__temp:o,_$_$anonymousState__temp2:n,_$_$anonymousState__temp3:a,icon:r}}}},{key:"_createData",value:function(){var t=this;this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2];var e=this.$prefix,r=this.__props,o=r.icons,a=r.showPrice,l=r.silverType,_=[],u=[];a&&o.forEach(function(t){t.type==s.default.BEFORE_PRICE&&_.push(t),t.type==s.default.AFTER_PRICE&&u.push(t)});var p=!1;o.forEach(function(t){t.tpl&&"2062"==t.tpl&&(p=!0)});var c=(0,i.default)({goods_tags:o.length&&o[0].type!=s.default.IN_BOTTOM_GOODS_IMG,goods_tags_name_bottom:!l&&o.length&&o[0].type==s.default.BOTTOM_TITLE,goods_tags_name_bottom_silver:l&&o.length&&o[0].type==s.default.BOTTOM_TITLE,goods_tags_price:a,goods_tags_bottom:o.length&&o[0].type==s.default.BOTTOM_PRICE&&!p,"goods_tags--girdle":o.length&&o[0].type==s.default.IN_BOTTOM_GOODS_IMG,"goods_tags--topleftpos":o.length&&o[0].type==s.default.IN_TOP_LEFT_GOODS_IMG}),g=a?_.map(function(r,o){return r={$original:(0,n.internal_get_original)(r)},{$loopState__temp11:a?t._createIconData(e+"bjzzzzzzzz"+o)(r.$original):null,$loopState__temp17:a?r.$original.type+"_"+r.$original.tpl+"_"+r.$original.id+"_"+o:null,$original:r.$original}}):[],d=a?u.map(function(r,o){return r={$original:(0,n.internal_get_original)(r)},{$loopState__temp13:a?t._createIconData(e+"cazzzzzzzz"+o)(r.$original):null,$loopState__temp19:a?r.$original.type+"_"+r.$original.tpl+"_"+r.$original.id+"_"+o:null,$original:r.$original}}):[],f=a?[]:o.map(function(r,o){return r={$original:(0,n.internal_get_original)(r)},{$loopState__temp15:a?null:t._createIconData(e+"cbzzzzzzzz"+o)(r.$original),$loopState__temp21:a?null:r.$original.type+"_"+r.$original.tpl+"_"+r.$original.id+"_"+o,$original:r.$original}});return Object.assign(this.__state,{loopArray8:g,loopArray9:d,loopArray10:f,cls:c,before:_,showPrice:a,after:u,icons:o}),this.__state}}]),e}(n.Component),e.$$events=[],e.defaultProps={showPrice:!1,icons:[]},e.multipleSlots=!0,e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/goods-tags/index",r);exports.default=u,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(u));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/goods-tags/index.js");$gwx5_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_2 || [];
function gz$gwx5_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'data']]])
Z([3,'gotoDetailPage'])
Z([3,'toggleMask'])
Z([3,'goods'])
Z([3,'this'])
Z([[7],[3,'anonymousState__temp4']])
Z(z[5])
Z([[7],[3,'clsStamp']])
Z([3,'img_tags_box'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'tagsInBottomGoodsImg']],[3,'length']]]])
Z([[7],[3,'$compid__20']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'tagsInTopLeftGoodsImg']],[3,'length']]]])
Z([[7],[3,'$compid__21']])
Z([[6],[[7],[3,'showState']],[3,'isVideo']])
Z([[6],[[7],[3,'showState']],[3,'isdynamicPhoto']])
Z([[6],[[7],[3,'showState']],[3,'isImg']])
Z([3,'goods_info'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'tagsBeforeTitle']],[3,'length']]]])
Z([[7],[3,'$compid__22']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'tagsBottomTitle']],[3,'length']]]])
Z([[7],[3,'$compid__23']])
Z([[7],[3,'$compid__24']])
Z([3,'price'])
Z([[7],[3,'floatPrice']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'tagsBottomPrice']],[3,'length']]]])
Z([[7],[3,'$compid__25']])
Z([[7],[3,'isAd']])
Z([[2,'&&'],[[7],[3,'isUseCustomMore']],[[7],[3,'isShowMask']]])
Z([[2,'&&'],[[7],[3,'isUseCustomMore']],[[2,'!'],[[7],[3,'isShowMask']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isUseCustomMore']]],[[6],[[6],[[7],[3,'maskConf']],[3,'btns']],[3,'length']]],[[2,'!'],[[7],[3,'isqianzhicang']]]])
Z([[7],[3,'isShowMask']])
Z(z[3])
Z([3,'goods_oper_mask'])
Z(z[5])
Z([3,'_anonIdx2'])
Z([3,'btn'])
Z([[7],[3,'loopArray2']])
Z([3,'type'])
Z([3,'onFeedBackItemClick'])
Z([[2,'+'],[1,'btn '],[[6],[[6],[[7],[3,'btn']],[3,'$original']],[3,'type']]])
Z([[6],[[6],[[7],[3,'btn']],[3,'$original']],[3,'id']])
Z(z[5])
Z([[2,'==='],[[6],[[6],[[7],[3,'btn']],[3,'$original']],[3,'type']],[1,'similar']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_2=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_2_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
var oHB=_v()
_(bGB,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
}
else{oHB.wxVkey=2
var xIB=_mz(z,'view',['bindtap',2,'catchlongpress',1,'class',2,'data-e-longpress-so',3,'data-e-tap-a-a',4,'data-e-tap-so',5],[],e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',8,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',9,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,10,e,s,gg)){eTB.wxVkey=1
var oVB=_n('goods-tags')
_rz(z,oVB,'compid',11,e,s,gg)
_(eTB,oVB)
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,12,e,s,gg)){bUB.wxVkey=1
var xWB=_n('goods-tags')
_rz(z,xWB,'compid',13,e,s,gg)
_(bUB,xWB)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
bUB.wxXCkey=3
_(cOB,tSB)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,14,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(cOB,lQB)
if(_oz(z,15,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(cOB,aRB)
if(_oz(z,16,e,s,gg)){aRB.wxVkey=1
}
oPB.wxXCkey=1
lQB.wxXCkey=1
aRB.wxXCkey=1
_(xIB,cOB)
var oXB=_n('view')
_rz(z,oXB,'class',17,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,18,e,s,gg)){fYB.wxVkey=1
var o2B=_n('goods-tags')
_rz(z,o2B,'compid',19,e,s,gg)
_(fYB,o2B)
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,20,e,s,gg)){cZB.wxVkey=1
var c3B=_n('goods-tags')
_rz(z,c3B,'compid',21,e,s,gg)
_(cZB,c3B)
}
var o4B=_n('goods-tags')
_rz(z,o4B,'compid',22,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'slot',23,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,24,e,s,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
_(o4B,l5B)
_(oXB,o4B)
var h1B=_v()
_(oXB,h1B)
if(_oz(z,25,e,s,gg)){h1B.wxVkey=1
var t7B=_n('goods-tags')
_rz(z,t7B,'compid',26,e,s,gg)
_(h1B,t7B)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
cZB.wxXCkey=3
h1B.wxXCkey=1
h1B.wxXCkey=3
_(xIB,oXB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,27,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,28,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,29,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(xIB,hMB)
if(_oz(z,30,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(xIB,oNB)
if(_oz(z,31,e,s,gg)){oNB.wxVkey=1
var e8B=_mz(z,'view',['catchtap',32,'class',1,'data-e-tap-so',2],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'view',['bindtap',39,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,43,oBC,xAC,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,37,o0B,e,s,gg,b9B,'btn','_anonIdx2','type')
_(oNB,e8B)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
_(oHB,xIB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
}
bGB.wxXCkey=1
bGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.wxml'] = [$gwx5_XC_2, './pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.wxml'] = $gwx5_XC_2( './pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../../common.js"),n=require("../../../../../npm/@tarojs/taro-weapp/index.js"),i=t(n),s=require("@base/function"),a=t(require("../../../../../npm/classnames/index.js")),u=t(require("../../../../../base/goto.weapp.js")),l=require("@base/url"),c=require("../../../report.js"),p=t(require("../base/index.js")),d=t(require("../../goods-tags/type.js")),_=new n.Events,m=(o=e=function(t){function e(){var t,o,n,i;(0,r._classCallCheck)(this,e);for(var s=arguments.length,a=Array(s),u=0;u<s;u++)a[u]=arguments[u];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(a))),n.$usedState=["anonymousState__temp","maskConf","loopArray2","$compid__20","$compid__21","$compid__22","$compid__23","$compid__24","$compid__25","data","anonymousState__temp4","clsStamp","tagsInBottomGoodsImg","tagsInTopLeftGoodsImg","showState","videoUrl","networkType","img","light_img","silverType","tagsBeforeTitle","tagsBottomTitle","floatPrice","tagsBottomPrice","isAd","isUseCustomMore","isShowMask","isqianzhicang","name","intPrice","mask","cmpId","__fn_call"],n.state={mask:!1},n.reported=!1,n.store=new Map,n.customComponents=["GoodsTags"],i=o,(0,r._possibleConstructorReturn)(n,i)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new i.default.RefsArray}},{key:"componentDidMount",value:function(){var t=this.props.cmpId;this.goodsIntersectionObserver(),t&&_.on(t+"_hideMask",this.hideMask.bind(this))}},{key:"shouldComponentUpdate",value:function(t,e){var o=this.props.data.id,r=this.state.mask!==e.mask;if(o==t.data.id&&!r)return!1}},{key:"componentWillUnmount",value:function(){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"componentWillUnmount",this).call(this);var t=this.props.cmpId;t&&_.off(t+"_hideMask",this.hideMask.bind(this)),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"goodsIntersectionObserver",value:function(){var t=this;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".goods",callback:function(e){var o=e.intersectionRatio,r=(void 0===o?0:o)>.5,n=t.props.data;r&&!t.reported&&n&&((0,c.report)(c.REPORT_ACTION.EXPOSURE,n,t.globalConfig),t.reported=!0,t.intersectionObserver.disconnect(),t.intersectionObserver=null)}}))}},{key:"showMask",value:function(){var t=this.props,e=t.cmpId,o=t.data,r=o.maskConf.ptag;e&&_.trigger(e+"_hideMask"),(0,c.addPtag)(r,{sku_id:o.id}),this.setState({mask:!0})}},{key:"hideMask",value:function(){this.setState({mask:!1})}},{key:"toggleMask",value:function(t){t.stopPropagation(),this.state.mask?this.hideMask(t):this.showMask(t)}},{key:"getFeedBackButton",value:function(t){var e=this.props.data;if(e)return e.maskConf.btns.find(function(e){return e.id==t})}},{key:"onCustomMoreClick",value:function(t){t.stopPropagation();var e=(this.globalConfig||{}).appConfig,o=(void 0===e?{}:e).customMore;(void 0===o?{}:o).handler.call(i.default.getCurrentPages().pop(),this.props.data)}},{key:"onFeedBackItemClick",value:function(t,e){var o=this.getFeedBackButton(t);if(o){var r=this.globalConfig.onFeedbackClick,n=o.action,a={remove:1,redirect:2};return(0,s.isFunction)(r)&&r.call(i.default.getCurrentPages().pop(),o),n==a.remove?this.remove(o,e):n==a.redirect?this.navigateTo(o,e):void 0}}},{key:"navigateTo",value:function(t){var e=t.link,o=this.props.data;(0,c.report)(c.REPORT_ACTION.FEED_BACK,(0,r._extends)({},o,{feedBack:t}),this.globalConfig),(0,u.default)((0,l.addUrlParam)(e,{sku:o.id}))}},{key:"remove",value:function(t,e){var o=this.globalConfig.events.onRemoveGoods,n=this.props.data;(0,c.report)(c.REPORT_ACTION.FEED_BACK,(0,r._extends)({},n,{feedBack:t}),this.globalConfig),o(e,n.id)}},{key:"filterInValid",value:function(t){var e=function(t){return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).every(function(e){return t[e]&&String(t[e]).trim().length})};return t.filter(function(t){var o={2001:function(){return e(t,["txt1"])},2003:function(){return e(t,["txt1"])},2002:function(){return e(t,["url1","txt1","urlsize1"])},2021:function(){return e(t,["url1","txt1","urlsize1"])},2013:function(){return e(t,["url1","txt1","urlsize1"])},2022:function(){return e(t,["url1","txt1","urlsize1"])},2023:function(){return e(t,["url1","txt1","urlsize1"])},2054:function(){return e(t,["url1","txt1","urlsize1"])},2025:function(){return e(t,["txt1"])},2012:function(){return e(t,["txt1"])},2004:function(){return e(t,["txt1"])},2011:function(){return e(t,["txt1"])},2008:function(){return e(t,["txt1"])},2009:function(){return e(t,["txt1"])},2006:function(){return e(t,["url1"])},2005:function(){return e(t,["txt1","txt2"])},2007:function(){return e(t,["txt1","url1"])},2017:function(){return e(t,["txt1","url1"])},2010:function(){return e(t,["txt1","url1"])},2019:function(){return e(t,["txt1","url1"])},2020:function(){return e(t,["txt1","url1","txt2","txt3","txt4"])},2014:function(){return e(t,["url1","urlsize1","url2","urlsize2","txt1"])},2055:function(){return e(t,["url1","urlsize1","txt1"])},2056:function(){return e(t,["txt1","txt2"])},2061:function(){return e(t,["txt1","url1","urlsize1"])},2062:function(){return e(t,["txt1","url1","urlsize1"])}}[t.tpl];return!!o&&o()})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2];var t=this.$prefix,e=(0,n.genCompid)(t+"$compid__20"),o=(0,r._slicedToArray)(e,2),i=o[0],u=o[1],l=(0,n.genCompid)(t+"$compid__21"),c=(0,r._slicedToArray)(l,2),p=c[0],_=c[1],m=(0,n.genCompid)(t+"$compid__22"),f=(0,r._slicedToArray)(m,2),g=f[0],h=f[1],v=(0,n.genCompid)(t+"$compid__23"),k=(0,r._slicedToArray)(v,2),y=k[0],C=k[1],x=(0,n.genCompid)(t+"$compid__24"),T=(0,r._slicedToArray)(x,2),b=T[0],O=T[1],M=(0,n.genCompid)(t+"$compid__25"),I=(0,r._slicedToArray)(M,2),P=I[0],$=I[1],B=this.__state.mask,E=this.__props,S=E.data,w=E.networkType;if(!S)return null;var j=S.name,A=S.img,R=S.highlightVideo,q=void 0===R?{}:R,z=S.price,F=S.maskConf,U=S.ext,G=void 0===U?{}:U,D=S.showState,L=void 0===D?{}:D,N=S.extraProps,V=(void 0===N?{}:N).silverType,K=void 0!==V&&V,W=G.rp,J=G.icon,X=void 0===J?[]:J,H=(W||{}).source,Q=(this.globalConfig||{}).appConfig,Y=(void 0===Q?{}:Q).customMore,Z=void 0===Y?{}:Y,tt=q&&q.playUrl&&""!=q.playUrl?q.playUrl:"",et=(0,s.isFunction)(Z.handler),ot=(0,a.default)({goods_img:!0,bg_jd_stamp:!0}),rt=String(z).split(/\./),nt=(0,r._slicedToArray)(rt,2),it=nt[0],st=nt[1],at=void 0===st?"":st;at=1==z?"":at;var ut=[],lt=[],ct=[],pt=[],dt=[],_t=[],mt=[];this.filterInValid(X).forEach(function(t){/^2/.test(t.tpl)&&(t.type==d.default.BEFORE_TITLE&&ut.push(t),t.type==d.default.BOTTOM_TITLE&&lt.push(t),t.type==d.default.BEFORE_PRICE&&ct.push(t),t.type==d.default.AFTER_PRICE&&pt.push(t),t.type==d.default.BOTTOM_PRICE&&dt.push(t),t.type==d.default.IN_BOTTOM_GOODS_IMG&&_t.push(t),t.type==d.default.IN_TOP_LEFT_GOODS_IMG&&mt.push(t))});var ft=1==H,gt=!1;dt.forEach(function(t){t.tpl&&"2062"==t.tpl&&(gt=!0)});var ht=Boolean(B&&F.btns.length&&!gt),vt=[].concat(ct,pt),kt={isVideo:L.isVideo,isdynamicPhoto:L.isdynamicPhoto},yt=ht?F.btns.map(function(t,e){return t={$original:(0,n.internal_get_original)(t)},{$loopState__temp3:ht?(0,n.internal_inline_style)({backgroundImage:"url("+t.$original.icon+")"}):null,$original:t.$original}}):[];return!!_t.length&&n.propsManager.set({icons:_t},u,i),!!mt.length&&n.propsManager.set({icons:mt},_,p),!!ut.length&&n.propsManager.set({icons:ut},h,g),!!lt.length&&n.propsManager.set({icons:lt,silverType:K},C,y),n.propsManager.set({icons:vt,showPrice:!0},O,b),!!dt.length&&n.propsManager.set({icons:dt},$,P),Object.assign(this.__state,{anonymousState__temp:vt,maskConf:F,loopArray2:yt,$compid__20:u,$compid__21:_,$compid__22:h,$compid__23:C,$compid__24:O,$compid__25:$,data:S,anonymousState__temp4:kt,clsStamp:ot,tagsInBottomGoodsImg:_t,tagsInTopLeftGoodsImg:mt,showState:L,videoUrl:tt,networkType:w,img:A,light_img:"https://img12.360buyimg.com/img/s232x329_jfs/t1/202039/15/26797/9916/6344d81bEe7a991ec/ac9ac6bb7889448d.png",silverType:K,tagsBeforeTitle:ut,tagsBottomTitle:lt,floatPrice:at,tagsBottomPrice:dt,isAd:ft,isUseCustomMore:et,isShowMask:ht,isqianzhicang:gt,name:j,intPrice:it}),this.__state}}]),e}(p.default),e.$$events=["gotoDetailPage","toggleMask","onCustomMoreClick","onFeedBackItemClick"],e.defaultProps={cmpId:null,data:{},networkType:""},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/goods/mall/index",o);exports.default=m,new(require("../../../../../../../bases/component.js").JDComponent)(require("../../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(m));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/goods/mall/index.js");$gwx5_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_3 || [];
function gz$gwx5_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[6],[[7],[3,'keywords']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_3=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_3_1()
var oHC=_v()
_(r,oHC)
if(_oz(z,0,e,s,gg)){oHC.wxVkey=1
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
}
oHC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'] = [$gwx5_XC_3, './pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml'] = $gwx5_XC_3( './pages/taro-recommend-my/components/jd-recommend/components/keywords/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/keywords/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),s=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),n=e(require("../../../../base/goto.weapp.js")),i=require("../../../../base/report_manager.weapp.js"),a=(r=t=function(e){function t(){var e,r,s,n;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return r=s=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),s.$usedState=["keywords","name","data"],s.reported=!1,s.customComponents=[],n=r,(0,o._possibleConstructorReturn)(s,n)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data.ptag,r=void 0===t?"":t;this.isSupportObserver&&r&&(this.intersectionObserver=this.createIntersectionObserver({selector:".keywords",callback:function(t){var o=t.intersectionRatio;(void 0===o?0:o)>.5&&!e.reported&&(i.ReportManager.addPtagExposure(r),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"onClick",value:function(e){e&&e.wxapplink&&(0,n.default)(e.wxapplink)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,r=t.content,o=void 0===r?[]:r,s=t.name,n=void 0===s?"你是不是在找":s;return Object.assign(this.__state,{keywords:o,name:n}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["onClick"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/keywords/index",r);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/keywords/index.js");$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'cmpId']]])
Z([3,'_anonIdx2'])
Z([3,'o'])
Z([[7],[3,'loopArray0']])
Z([3,'id'])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'goods']])
Z([[6],[[7],[3,'o']],[3,'$compid__4']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'act']])
Z([[6],[[7],[3,'o']],[3,'$compid__5']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'keywords']])
Z([[6],[[7],[3,'o']],[3,'$compid__6']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'xiaoyuan']])
Z([[6],[[7],[3,'o']],[3,'$compid__7']])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'liveVideo']],[[7],[3,'canLiveVideo']]])
Z([[6],[[7],[3,'o']],[3,'$compid__8']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'video']])
Z([[6],[[7],[3,'o']],[3,'$compid__9']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'minor']])
Z([[6],[[7],[3,'o']],[3,'$compid__10']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
var tKC=_v()
_(r,tKC)
if(_oz(z,0,e,s,gg)){tKC.wxVkey=1
var eLC=_v()
_(tKC,eLC)
if(_oz(z,1,e,s,gg)){eLC.wxVkey=1
}
else{eLC.wxVkey=2
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,6,oPC,xOC,gg)){hSC.wxVkey=1
var eZC=_n('mall-goods')
_rz(z,eZC,'compid',7,oPC,xOC,gg)
_(hSC,eZC)
}
var oTC=_v()
_(fQC,oTC)
if(_oz(z,8,oPC,xOC,gg)){oTC.wxVkey=1
var b1C=_n('image-swiper')
_rz(z,b1C,'compid',9,oPC,xOC,gg)
_(oTC,b1C)
}
var cUC=_v()
_(fQC,cUC)
if(_oz(z,10,oPC,xOC,gg)){cUC.wxVkey=1
var o2C=_n('keywords')
_rz(z,o2C,'compid',11,oPC,xOC,gg)
_(cUC,o2C)
}
var oVC=_v()
_(fQC,oVC)
if(_oz(z,12,oPC,xOC,gg)){oVC.wxVkey=1
var x3C=_n('xiao-yuan')
_rz(z,x3C,'compid',13,oPC,xOC,gg)
_(oVC,x3C)
}
var lWC=_v()
_(fQC,lWC)
if(_oz(z,14,oPC,xOC,gg)){lWC.wxVkey=1
var o4C=_n('live-video')
_rz(z,o4C,'compid',15,oPC,xOC,gg)
_(lWC,o4C)
}
var aXC=_v()
_(fQC,aXC)
if(_oz(z,16,oPC,xOC,gg)){aXC.wxVkey=1
var f5C=_n('video-card')
_rz(z,f5C,'compid',17,oPC,xOC,gg)
_(aXC,f5C)
}
var tYC=_v()
_(fQC,tYC)
if(_oz(z,18,oPC,xOC,gg)){tYC.wxVkey=1
var c6C=_n('minor')
_rz(z,c6C,'compid',19,oPC,xOC,gg)
_(tYC,c6C)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
cUC.wxXCkey=3
oVC.wxXCkey=1
oVC.wxXCkey=3
lWC.wxXCkey=1
lWC.wxXCkey=3
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
return fQC
}
bMC.wxXCkey=4
_2z(z,4,oNC,e,s,gg,bMC,'o','_anonIdx2','id')
}
eLC.wxXCkey=1
eLC.wxXCkey=3
}
tKC.wxXCkey=1
tKC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.wxml'] = [$gwx5_XC_4, './pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.wxml'] = $gwx5_XC_4( './pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/layout/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,r,o=require("../../../../../common.js"),t=require("../../../../../npm/@tarojs/taro-weapp/index.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(t),i=require("../../../../../utils/util.js"),n=a.default.getApp().systemInfo.SDKVersion,p=(r=e=function(e){function r(){var e,t,a,i;(0,o._classCallCheck)(this,r);for(var n=arguments.length,p=Array(n),s=0;s<n;s++)p[s]=arguments[s];return t=a=(0,o._possibleConstructorReturn)(this,(e=r.__proto__||Object.getPrototypeOf(r)).call.apply(e,[this].concat(p))),a.$usedState=["loopArray0","cmpId","feeds","canLiveVideo","networkType"],a.customComponents=["MallGoods","ImageSwiper","Keywords","XiaoYuan","LiveVideo","VideoCard","Minor"],i=t,(0,o._possibleConstructorReturn)(a,i)}return(0,o._inherits)(r,e),(0,o._createClass)(r,[{key:"_constructor",value:function(e){(0,o._get)(r.prototype.__proto__||Object.getPrototypeOf(r.prototype),"_constructor",this).call(this,e),this.$$refs=new a.default.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2];var e=this.$prefix,r=this.__props,a=r.feeds,p=r.cmpId,s=r.networkType,d=void 0===s?"":s;if(!p)return null;var z=(0,i.compareVersion)(n,"2.19.2")>=0,c=a.map(function(r,a){r={$original:(0,t.internal_get_original)(r)};var i=(0,t.genCompid)(e+"azzzzzzzzz"+a,!0),n=(0,o._slicedToArray)(i,2),s=n[0],c=n[1];r.$original.extraProps.itemType.goods&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},c,s);var l=(0,t.genCompid)(e+"bzzzzzzzzz"+a,!0),_=(0,o._slicedToArray)(l,2),m=_[0],g=_[1];r.$original.extraProps.itemType.act&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},g,m);var u=(0,t.genCompid)(e+"czzzzzzzzz"+a,!0),y=(0,o._slicedToArray)(u,2),$=y[0],f=y[1];r.$original.extraProps.itemType.keywords&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},f,$);var T=(0,t.genCompid)(e+"dzzzzzzzzz"+a,!0),v=(0,o._slicedToArray)(T,2),h=v[0],w=v[1];r.$original.extraProps.itemType.xiaoyuan&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},w,h);var C=(0,t.genCompid)(e+"ezzzzzzzzz"+a,!0),x=(0,o._slicedToArray)(C,2),k=x[0],j=x[1];r.$original.extraProps.itemType.liveVideo&&z&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},j,k);var A=(0,t.genCompid)(e+"fzzzzzzzzz"+a,!0),I=(0,o._slicedToArray)(A,2),P=I[0],M=I[1];r.$original.extraProps.itemType.video&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},M,P);var b=(0,t.genCompid)(e+"gzzzzzzzzz"+a,!0),V=(0,o._slicedToArray)(b,2),O=V[0],q=V[1];return r.$original.extraProps.itemType.minor&&t.propsManager.set({data:r.$original,cmpId:p,networkType:d},q,O),{$compid__4:c,$compid__5:g,$compid__6:f,$compid__7:w,$compid__8:j,$compid__9:M,$compid__10:q,$original:r.$original}});return Object.assign(this.__state,{loopArray0:c,cmpId:p,feeds:a,canLiveVideo:z}),this.__state}}]),r}(t.Component),e.$$events=[],e.defaultProps={feeds:[]},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/layout/list/index",r);exports.default=p,new(require("../../../../../../../bases/component.js").JDComponent)(require("../../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/layout/list/index.js");$gwx5_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_5 || [];
function gz$gwx5_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'cmpId']]])
Z([3,'index'])
Z([3,'feeds'])
Z([[7],[3,'loopArray1']])
Z([3,'clsLayout'])
Z([3,'_anonIdx2'])
Z([3,'o'])
Z([[6],[[7],[3,'feeds']],[3,'$anonymousCallee__0']])
Z([3,'id'])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'goods']])
Z([[6],[[7],[3,'o']],[3,'$compid__11']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'newUserGoods']])
Z([[6],[[7],[3,'o']],[3,'$compid__12']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'act']])
Z([[6],[[7],[3,'o']],[3,'$compid__13']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'keywords']])
Z([[6],[[7],[3,'o']],[3,'$compid__14']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'rank']])
Z([[6],[[7],[3,'o']],[3,'$compid__15']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'xiaoyuan']])
Z([[6],[[7],[3,'o']],[3,'$compid__16']])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'liveVideo']],[[7],[3,'canLiveVideo']]])
Z([[6],[[7],[3,'o']],[3,'$compid__17']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'video']])
Z([[6],[[7],[3,'o']],[3,'$compid__18']])
Z([[6],[[6],[[6],[[6],[[7],[3,'o']],[3,'$original']],[3,'extraProps']],[3,'itemType']],[3,'minor']])
Z([[6],[[7],[3,'o']],[3,'$compid__19']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_5=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_5_1()
var o8C=_v()
_(r,o8C)
if(_oz(z,0,e,s,gg)){o8C.wxVkey=1
var c9C=_v()
_(o8C,c9C)
if(_oz(z,1,e,s,gg)){c9C.wxVkey=1
}
else{c9C.wxVkey=2
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_v()
_(eDD,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,10,fID,oHD,gg)){oLD.wxVkey=1
var xUD=_n('mall-goods')
_rz(z,xUD,'compid',11,fID,oHD,gg)
_(oLD,xUD)
}
var cMD=_v()
_(cJD,cMD)
if(_oz(z,12,fID,oHD,gg)){cMD.wxVkey=1
var oVD=_n('new-user-goods')
_rz(z,oVD,'compid',13,fID,oHD,gg)
_(cMD,oVD)
}
var oND=_v()
_(cJD,oND)
if(_oz(z,14,fID,oHD,gg)){oND.wxVkey=1
var fWD=_n('image-swiper')
_rz(z,fWD,'compid',15,fID,oHD,gg)
_(oND,fWD)
}
var lOD=_v()
_(cJD,lOD)
if(_oz(z,16,fID,oHD,gg)){lOD.wxVkey=1
var cXD=_n('keywords')
_rz(z,cXD,'compid',17,fID,oHD,gg)
_(lOD,cXD)
}
var aPD=_v()
_(cJD,aPD)
if(_oz(z,18,fID,oHD,gg)){aPD.wxVkey=1
var hYD=_n('act-rank')
_rz(z,hYD,'compid',19,fID,oHD,gg)
_(aPD,hYD)
}
var tQD=_v()
_(cJD,tQD)
if(_oz(z,20,fID,oHD,gg)){tQD.wxVkey=1
var oZD=_n('xiao-yuan')
_rz(z,oZD,'compid',21,fID,oHD,gg)
_(tQD,oZD)
}
var eRD=_v()
_(cJD,eRD)
if(_oz(z,22,fID,oHD,gg)){eRD.wxVkey=1
var c1D=_n('live-video')
_rz(z,c1D,'compid',23,fID,oHD,gg)
_(eRD,c1D)
}
var bSD=_v()
_(cJD,bSD)
if(_oz(z,24,fID,oHD,gg)){bSD.wxVkey=1
var o2D=_n('video-card')
_rz(z,o2D,'compid',25,fID,oHD,gg)
_(bSD,o2D)
}
var oTD=_v()
_(cJD,oTD)
if(_oz(z,26,fID,oHD,gg)){oTD.wxVkey=1
var l3D=_n('minor')
_rz(z,l3D,'compid',27,fID,oHD,gg)
_(oTD,l3D)
}
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
aPD.wxXCkey=3
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
bSD.wxXCkey=1
bSD.wxXCkey=3
oTD.wxXCkey=1
oTD.wxXCkey=3
return cJD
}
oFD.wxXCkey=4
_2z(z,8,xGD,tCD,aBD,gg,oFD,'o','_anonIdx2','id')
return eDD
}
o0C.wxXCkey=4
_2z(z,4,lAD,e,s,gg,o0C,'feeds','index','clsLayout')
}
c9C.wxXCkey=1
c9C.wxXCkey=3
}
o8C.wxXCkey=1
o8C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.wxml'] = [$gwx5_XC_5, './pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.wxml'] = $gwx5_XC_5( './pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../../common.js"),t=require("../../../../../npm/@tarojs/taro-weapp/index.js"),i=function(e){return e&&e.__esModule?e:{default:e}}(t),a=require("../../../../../utils/util.js"),n=i.default.getApp().systemInfo.SDKVersion,s=(o=e=function(e){function o(){var e,t,i,a;(0,r._classCallCheck)(this,o);for(var n=arguments.length,s=Array(n),p=0;p<n;p++)s[p]=arguments[p];return t=i=(0,r._possibleConstructorReturn)(this,(e=o.__proto__||Object.getPrototypeOf(o)).call.apply(e,[this].concat(s))),i.$usedState=["loopArray1","cmpId","clsRoot","leftFeeds","rightFeeds","canLiveVideo","networkType"],i.state={leftFeeds:[],rightFeeds:[]},i.customComponents=["MallGoods","NewUserGoods","ImageSwiper","Keywords","ActRank","XiaoYuan","LiveVideo","VideoCard","Minor"],a=t,(0,r._possibleConstructorReturn)(i,a)}return(0,r._inherits)(o,e),(0,r._createClass)(o,[{key:"_constructor",value:function(e){(0,r._get)(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,e),this.$$refs=new i.default.RefsArray}},{key:"showState",value:function(e,o){var r=!1,t=!1,i=!1,a=this.props.networkType,n=void 0===a?"":a,s=e.highlightVideo,p=s&&s.playUrl&&""!=s.playUrl?s.playUrl:"",d=o.video,c=o.dynamic;return s?1==s.highlightSwitch?s.differenceProduct?""!=p&&"wifi"==n?d?c?(i=!0,t=!1,r=!1):(i=!1,t=!0,r=!1):(i=!1,t=!1,r=!0):c?(i=!0,t=!1,r=!1):(i=!1,t=!0,r=!1):(i=!0,t=!1,r=!1):2==s.highlightSwitch&&""!=p&&"wifi"==n?d?(i=!0,t=!1,r=!1):(i=!1,t=!1,r=!0):(i=!0,t=!1,r=!1):(i=!0,t=!1,r=!1),{isVideo:r,isdynamicPhoto:t,isImg:i}}},{key:"updateStateObj",value:function(e,o){var r=e.isVideo,t=e.isdynamicPhoto,i=e.isImg,a=o.count,n=o.video,s=o.dynamic;return r?{count:0,video:!0,dynamic:s}:t?{count:0,video:n,dynamic:!0}:i?a+Number(n)+Number(s)>=5?{count:0,video:!1,dynamic:!1}:{count:a+1,video:n,dynamic:s}:void 0}},{key:"_createData",value:function(){var e=this;this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2];var o=this.$prefix,i=this.__props,s=i.feeds,p=void 0===s?[]:s,d=i.cmpId,c=i.networkType,l=void 0===c?"":c;if(!d)return null;var z=this.__state,m=z.leftFeeds,g=z.rightFeeds,u=[],_=[],y=0,h=0,$={count:0,video:!1,dynamic:!1};p.forEach(function(o){var r=e.showState(o,$);$=e.updateStateObj(r,$),o.showState=r,o&&(y<=h?(u.push(o),y+=o.itemHeight):(_.push(o),h+=o.itemHeight))}),m=u,g=_;var v=(0,a.compareVersion)(n,"2.19.2")>=0,f=[m,g].map(function(e,i){return e={$original:(0,t.internal_get_original)(e)},{clsLayout:0===i?"c":"e",$anonymousCallee__0:e.$original.map(function(a,n){a={$original:(0,t.internal_get_original)(a)};var s=(0,t.genCompid)(o+"hzzzzzzzzz"+i+"-"+n,!0),p=(0,r._slicedToArray)(s,2),c=p[0],z=p[1];a.$original.extraProps.itemType.goods&&t.propsManager.set({data:a.$original,cmpId:d,networkType:l},z,c);var m=(0,t.genCompid)(o+"izzzzzzzzz"+i+"-"+n,!0),g=(0,r._slicedToArray)(m,2),u=g[0],_=g[1];a.$original.extraProps.itemType.newUserGoods&&t.propsManager.set({data:a.$original,cmpId:d,networkType:l},_,u);var y=(0,t.genCompid)(o+"jzzzzzzzzz"+i+"-"+n,!0),h=(0,r._slicedToArray)(y,2),$=h[0],f=h[1];a.$original.extraProps.itemType.act&&t.propsManager.set({data:a.$original,cmpId:d,networkType:l},f,$);var w=(0,t.genCompid)(o+"bazzzzzzzz"+i+"-"+n,!0),T=(0,r._slicedToArray)(w,2),k=T[0],C=T[1];a.$original.extraProps.itemType.keywords&&t.propsManager.set({data:a.$original,networkType:l},C,k);var b=(0,t.genCompid)(o+"bbzzzzzzzz"+i+"-"+n,!0),x=(0,r._slicedToArray)(b,2),P=x[0],j=x[1];a.$original.extraProps.itemType.rank&&t.propsManager.set({data:a.$original,networkType:l},j,P);var A=(0,t.genCompid)(o+"bczzzzzzzz"+i+"-"+n,!0),M=(0,r._slicedToArray)(A,2),I=M[0],S=M[1];a.$original.extraProps.itemType.xiaoyuan&&t.propsManager.set({data:a.$original,networkType:l},S,I);var V=(0,t.genCompid)(o+"bdzzzzzzzz"+i+"-"+n,!0),O=(0,r._slicedToArray)(V,2),F=O[0],L=O[1];a.$original.extraProps.itemType.liveVideo&&v&&t.propsManager.set({data:a.$original,networkType:l},L,F);var R=(0,t.genCompid)(o+"bezzzzzzzz"+i+"-"+n,!0),q=(0,r._slicedToArray)(R,2),U=q[0],D=q[1];a.$original.extraProps.itemType.video&&t.propsManager.set({data:a.$original,cmpId:d,networkType:l},D,U);var G=(0,t.genCompid)(o+"bfzzzzzzzz"+i+"-"+n,!0),N=(0,r._slicedToArray)(G,2),H=N[0],K=N[1];return a.$original.extraProps.itemType.minor&&t.propsManager.set({data:a.$original,cmpId:d,networkType:l},K,H),{clsLayout:e.clsLayout,$compid__11:z,$compid__12:_,$compid__13:f,$compid__14:C,$compid__15:j,$compid__16:S,$compid__17:L,$compid__18:D,$compid__19:K,$original:a.$original}}),$original:e.$original}});return Object.assign(this.__state,{loopArray1:f,cmpId:d,clsRoot:"a b",canLiveVideo:v}),this.__state}}]),o}(t.Component),e.$$events=[],e.defaultProps={feeds:[]},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/layout/waterfall/index",o);exports.default=s,new(require("../../../../../../../bases/component.js").JDComponent)(require("../../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(s));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/layout/waterfall/index.js");$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'gotoVideo'])
Z([3,'live-video'])
Z([[7],[3,'data']])
Z([3,'this'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
var e6D=_mz(z,'view',['bindtap',1,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],e,s,gg)
var b7D=_n('thumb-up')
_(e6D,b7D)
_(t5D,e6D)
}
t5D.wxXCkey=1
t5D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'] = [$gwx5_XC_6, './pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml'] = $gwx5_XC_6( './pages/taro-recommend-my/components/jd-recommend/components/live-video/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/live-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,n,o=require("../../../../common.js"),r=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),s=e(require("../../../../base/toast.weapp.js")),i=require("../../report.js"),a=(n=t=function(e){function t(){var e,n,r,s;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return n=r=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),r.$usedState=["data","imgbase","nickname","name"],r.reported=!1,r.customComponents=["ThumbUp"],s=n,(0,o._possibleConstructorReturn)(r,s)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new r.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data,n=(void 0===t?{}:t).bptag,o=void 0===n?"":n;this.isSupportObserver&&o&&(this.intersectionObserver=this.createIntersectionObserver({selector:".live-video",callback:function(t){var n=t.intersectionRatio;(void 0===n?0:n)>.5&&!e.reported&&(i.ReportManager.addPtagExposure(o),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"gotoVideo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i.ReportManager.addPtag(e.dptag),wx.openChannelsLive({finderUserName:(e.videoid||"").trim(),success:function(e){console.log("openChannelsLive成功",e)},fail:function(e){console.log("openChannelsLive-fail",e),"openChannelsLive:fail cancel"!==e.errMsg&&s.default.show({icon:"none",content:"系统开小差了，请稍后试试~"})}})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,n=t.name,o=t.nickname,r=t.imgbase;return Object.assign(this.__state,{data:t,imgbase:r,nickname:o,name:n}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoVideo"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/live-video/index",n);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/live-video/index.js");$gwx5_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_7 || [];
function gz$gwx5_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_7=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_7_1()
var x9D=_v()
_(r,x9D)
if(_oz(z,0,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/loading/index.wxml'] = [$gwx5_XC_7, './pages/taro-recommend-my/components/jd-recommend/components/loading/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/loading/index.wxml'] = $gwx5_XC_7( './pages/taro-recommend-my/components/jd-recommend/components/loading/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/loading/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,e,o=require("../../../../common.js"),r=require("../../../../npm/@tarojs/taro-weapp/index.js"),s=function(t){return t&&t.__esModule?t:{default:t}}(r),n=(e=t=function(t){function e(){var t,r,s,n;(0,o._classCallCheck)(this,e);for(var a=arguments.length,p=Array(a),i=0;i<a;i++)p[i]=arguments[i];return r=s=(0,o._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(p))),s.$usedState=[],s.customComponents=[],n=r,(0,o._possibleConstructorReturn)(s,n)}return(0,o._inherits)(e,t),(0,o._createClass)(e,[{key:"_constructor",value:function(t){(0,o._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new s.default.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;return Object.assign(this.__state,{}),this.__state}}]),e}(r.Component),t.$$events=[],t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/loading/index",e);exports.default=n,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(n));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/loading/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/loading/index.js");$gwx5_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_8 || [];
function gz$gwx5_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_8=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_8_1()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
}
fAE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'] = [$gwx5_XC_8, './pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml'] = $gwx5_XC_8( './pages/taro-recommend-my/components/jd-recommend/components/minor/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/minor/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/minor/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/minor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),i=t(n),s=t(require("../../../../base/goto.weapp.js")),a=require("../../report.js"),p=(o=e=function(t){function e(){var t,o,n,i;(0,r._classCallCheck)(this,e);for(var s=arguments.length,a=Array(s),p=0;p<s;p++)a[p]=arguments[p];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(a))),n.$usedState=["loopArray6","title_logo","productInfos","title","data"],n.reported=!1,n.reportedCard=[],n.customComponents=[],i=o,(0,r._possibleConstructorReturn)(n,i)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new i.default.RefsArray}},{key:"componentDidMount",value:function(){var t=this,e=this.props.data,o=e.ext,r=void 0===o?{}:o,n=e.productInfos,i=void 0===n?[]:n,s=e.extraProps,p=void 0===s?{}:s;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".minor-box",callback:function(e){var o=e.intersectionRatio;(void 0===o?0:o)>.5&&!t.reported&&((0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR,{ext:r,extraProps:p},t.globalConfig),i[0]&&i[0].forEach(function(e){(0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR_SHOP,{minorShop:e,frame:"1",ext:r,extraProps:p},t.globalConfig)}),t.reportedCard.push(0),t.reported=!0,t.intersectionObserver.disconnect(),t.intersectionObserver=null)}}))}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"onChange",value:function(t){var e=this,o=t.detail.current,r=this.props.data,n=r.ext,i=void 0===n?{}:n,s=r.productInfos,p=void 0===s?[]:s,c=r.extraProps,u=void 0===c?{}:c;p[o]&&this.reported&&-1==this.reportedCard.indexOf(o)&&(p[o].forEach(function(t){(0,a.report)(a.REPORT_ACTION.EXPOSURE_MINOR_SHOP,{minorShop:t,frame:String(o+1),ext:i,extraProps:u},e.globalConfig)}),this.reportedCard.push(o))}},{key:"onClick",value:function(t,e,o){var r=this.props.data,n=r.ext,i=void 0===n?{}:n,p=r.productInfos,c=void 0===p?[]:p,u=r.extraProps;(0,a.report)(a.REPORT_ACTION.CLICK_MINOR_SHOP,{minorShop:c[e][o],frame:String(e+1),ext:i,extraProps:u},this.globalConfig),(0,s.default)(t,{ptag:""})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var t=this.__props.data,e=void 0===t?{}:t,o=e.title,r=void 0===o?"":o,i=e.productInfos,s=void 0===i?[]:i,a=s.map(function(t,e){return{$loopState__temp2:"page-"+e,$original:(t={$original:(0,n.internal_get_original)(t)}).$original}});return Object.assign(this.__state,{loopArray6:a,title_logo:"https://img12.360buyimg.com/img/jfs/t1/156045/5/43371/3134/661d0c78Fab93731f/49308bea37b6b47a.png",productInfos:s,title:r}),this.__state}}]),e}(t(require("../goods/base/index.js")).default),e.$$events=["onChange","onClick"],e.defaultProps={data:{}},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/minor/index",o);exports.default=p,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(p));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/minor/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/minor/index.js");$gwx5_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_9 || [];
function gz$gwx5_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'data']]])
Z([3,'gotoDetailPage'])
Z([3,'goods'])
Z([3,'this'])
Z([[7],[3,'isAd']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_9=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_9_1()
var hCE=_v()
_(r,hCE)
if(_oz(z,0,e,s,gg)){hCE.wxVkey=1
var oDE=_v()
_(hCE,oDE)
if(_oz(z,1,e,s,gg)){oDE.wxVkey=1
}
else{oDE.wxVkey=2
var cEE=_mz(z,'view',['bindtap',2,'class',1,'data-e-tap-so',2],[],e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,5,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
_(oDE,cEE)
}
oDE.wxXCkey=1
}
hCE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.wxml'] = [$gwx5_XC_9, './pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.wxml'] = $gwx5_XC_9( './pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),s=e(n),i=require("../../report.js"),a=(r=t=function(e){function t(){var e,r,n,s;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),p=0;p<i;p++)a[p]=arguments[p];return r=n=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),n.$usedState=["anonymousState__temp","data","img","silverType","isAd","name","intPrice","floatPrice"],n.reported=!1,n.customComponents=[],s=r,(0,o._possibleConstructorReturn)(n,s)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new s.default.RefsArray}},{key:"componentWillUnmount",value:function(){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"componentWillUnmount",this).call(this),this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"componentDidMount",value:function(){var e=this;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".goods",callback:function(t){var r=t.intersectionRatio,o=(void 0===r?0:r)>.5,n=e.props.data;o&&!e.reported&&n&&((0,i.report)(i.REPORT_ACTION.EXPOSURE,n,e.globalConfig),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data;if(!e)return null;var t=e.name,r=e.img,s=e.ext,i=void 0===s?{}:s,a=e.extraProps,p=(void 0===a?{}:a).silverType,c=void 0!==p&&p,l=e.price,u=i.rp,_=i.icon,d=(u||{}).source;_&&_.length>0&&_.forEach(function(e){"2054"==e.tpl&&(l=parseFloat(e.txt1.split("￥")[1]))});var f=String(l).split(/\./),v=(0,o._slicedToArray)(f,2),m=v[0],h=v[1],y=void 0===h?"":h;y=1==l?"":y;var b="font-size:52rx";m>999&&m<=9999?b="font-size:44rpx":m>9999&&m<=99999?b="font-size:32rpx":m>99999&&(b="font-size:32rpx",y="");var g=1==d,O=(0,n.internal_inline_style)(b);return Object.assign(this.__state,{anonymousState__temp:O,data:e,img:r,silverType:c,isAd:g,name:t,intPrice:m,floatPrice:y}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoDetailPage"],t.defaultProps={cmpId:null,data:{},networkType:""},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/newUserGoods/index",r);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/newUserGoods/index.js");$gwx5_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_10 || [];
function gz$gwx5_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[6],[[7],[3,'items']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_10=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_10_1()
var aHE=_v()
_(r,aHE)
if(_oz(z,0,e,s,gg)){aHE.wxVkey=1
var tIE=_v()
_(aHE,tIE)
if(_oz(z,1,e,s,gg)){tIE.wxVkey=1
}
var eJE=_v()
_(aHE,eJE)
if(_oz(z,2,e,s,gg)){eJE.wxVkey=1
}
tIE.wxXCkey=1
eJE.wxXCkey=1
}
aHE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'] = [$gwx5_XC_10, './pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml'] = $gwx5_XC_10( './pages/taro-recommend-my/components/jd-recommend/components/swiper/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),n=require("../../../../npm/@tarojs/taro-weapp/index.js"),i=e(n),a=e(require("../../../../base/goto.weapp.js")),s=require("../../report.js"),l=(r=t=function(e){function t(){var e,r,n,i;(0,o._classCallCheck)(this,t);for(var a=arguments.length,s=Array(a),l=0;l<a;l++)s[l]=arguments[l];return r=n=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(s))),n.$usedState=["anonymousState__temp5","loopArray3","loopArray4","items","isFocusBanner","interval","data"],n.hasInViewPort=!1,n.reported=!1,n.itemIndex=0,n.reportedCard=[],n.customComponents=[],i=r,(0,o._possibleConstructorReturn)(n,i)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new i.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&(this.intersectionObserver.disconnect(),this.intersectionObserver=null)}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data,r=t.ptag,n=void 0===r?"":r,i=t.advertInfos,a=void 0===i?[]:i,l=t.extraProps,p=t.tpl,u=void 0===p?"":p,d=t.ext,c=void 0===d?{}:d;this.isSupportObserver&&(this.intersectionObserver=this.createIntersectionObserver({selector:".swiper",callback:function(t){var r=t.intersectionRatio,i=(void 0===r?0:r)>.5;e.hasInViewPort=i;var p=(a||[])[e.itemIndex];i&&!e.reported&&(n&&s.ReportManager.addPtagExposure(n),(0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},p,{tpl:u,extraProps:l,frame:"",ext:c}),e.globalConfig),(0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},p,{tpl:u,extraProps:l,frame:0,ext:c}),e.globalConfig),e.reportedCard.push(0),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"onChange",value:function(e){var t=e.detail.current,r=this.props.data,n=void 0===r?{}:r,i=n.advertInfos,a=void 0===i?[]:i,l=n.extraProps,p=void 0===l?{}:l,u=n.tpl,d=void 0===u?"":u,c=n.ext,_=void 0===c?{}:c;a[t]&&this.hasInViewPort&&-1==this.reportedCard.indexOf(t)&&((0,s.report)(s.REPORT_ACTION.EXPOSURE_AD,(0,o._extends)({},a[t],{extraProps:p,tpl:d,frame:t,ext:_}),this.globalConfig),this.reportedCard.push(t))}},{key:"gotoDetailPage",value:function(e,t){var r=this.props.data,n=r.extraProps,i=void 0===n?{}:n,l=r.ptag,p=r.tpl,u=void 0===p?"":p,d=r.ext,c=void 0===d?{}:d,_=e.link,h=void 0===_?"":_,g=e.ptag,v=l||g;(0,s.report)(s.REPORT_ACTION.CLICK_AD,(0,o._extends)({},e,{extraProps:i,ptag:v,tpl:u,frame:t,ext:c}),this.globalConfig),(0,a.default)(h,{ptag:v})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,r=t.advertInfos,o=void 0===r?[]:r,a=t.duration,s=void 0===a?3:a,l=t.tpl,p=1e3*(+s||3);console.log(l);var u=[];o.forEach(function(e){e.pictureUrl&&""!=e.pictureUrl&&e.link&&""!=e.link&&u.push(e)});var d=u.length>1?(0,n.internal_inline_style)({height:i.default.pxTransform(u[0].picHeight)}):null,c=1===u.length?u.map(function(e,t){return e={$original:(0,n.internal_get_original)(e)},{$loopState__temp2:1===u.length?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$loopState__temp4:1===u.length?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$original:e.$original}}):[],_=u.length>1?u.map(function(e,t){return e={$original:(0,n.internal_get_original)(e)},{$loopState__temp7:u.length>1?(0,n.internal_inline_style)({height:i.default.pxTransform(e.$original.picHeight)}):null,$original:e.$original}}):[];return Object.assign(this.__state,{anonymousState__temp5:d,loopArray3:c,loopArray4:_,items:u,isFocusBanner:!0,interval:p}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoDetailPage","onChange"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/swiper/index",r);exports.default=l,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(l));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/swiper/index.js");$gwx5_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_11 || [];
function gz$gwx5_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_11=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_11_1()
var oLE=_v()
_(r,oLE)
if(_oz(z,0,e,s,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.wxml'] = [$gwx5_XC_11, './pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.wxml'] = $gwx5_XC_11( './pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(exports,"__esModule",{value:!0});var e,o,r=require("../../../../common.js"),n=t(require("../../../../npm/@tarojs/taro-weapp/index.js")),s=(o=e=function(t){function e(){var t,o,n,s;(0,r._classCallCheck)(this,e);for(var a=arguments.length,u=Array(a),p=0;p<a;p++)u[p]=arguments[p];return o=n=(0,r._possibleConstructorReturn)(this,(t=e.__proto__||Object.getPrototypeOf(e)).call.apply(t,[this].concat(u))),n.$usedState=[],n.customComponents=[],s=o,(0,r._possibleConstructorReturn)(n,s)}return(0,r._inherits)(e,t),(0,r._createClass)(e,[{key:"_constructor",value:function(t){(0,r._get)(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=new n.default.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"componentWillUnmount",value:function(){}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;return Object.assign(this.__state,{}),this.__state}}]),e}(t(require("../goods/base/index.js")).default),e.$$events=[],e.defaultProps={data:{}},e.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/thumb-up/index",o);exports.default=s,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(s));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/thumb-up/index.js");$gwx5_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_12 || [];
function gz$gwx5_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'imgShow']],[[7],[3,'cardShow']]])
Z([3,'video-box'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'videotitle']],[[2,'!='],[[6],[[7],[3,'data']],[3,'videotitle']],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'videoProductInfos']],[3,'length']],[1,0]])
Z([3,'video-shops'])
Z([[2,'=='],[[6],[[7],[3,'videoProductInfos']],[3,'length']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'videoProductInfos']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_12=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_12_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_v()
_(oNE,fOE)
if(_oz(z,1,e,s,gg)){fOE.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',2,e,s,gg)
var hQE=_v()
_(cPE,hQE)
if(_oz(z,3,e,s,gg)){hQE.wxVkey=1
}
var oRE=_v()
_(cPE,oRE)
if(_oz(z,4,e,s,gg)){oRE.wxVkey=1
var cSE=_n('view')
_rz(z,cSE,'class',5,e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,6,e,s,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,7,e,s,gg)){lUE.wxVkey=1
}
oTE.wxXCkey=1
lUE.wxXCkey=1
_(oRE,cSE)
}
hQE.wxXCkey=1
oRE.wxXCkey=1
_(fOE,cPE)
}
fOE.wxXCkey=1
}
oNE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.wxml'] = [$gwx5_XC_12, './pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.wxml'] = $gwx5_XC_12( './pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/videoCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,o,r=require("../../../../common.js"),s=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),n=require("../../report.js"),a=(o=t=function(e){function t(){var e,o,s,n;(0,r._classCallCheck)(this,t);for(var a=arguments.length,i=Array(a),u=0;u<a;u++)i[u]=arguments[u];return o=s=(0,r._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(i))),s.$usedState=["data","imgShow","cardShow","networkType","videoProductInfos"],s.state={imgShow:!0},s.customComponents=[],n=o,(0,r._possibleConstructorReturn)(s,n)}return(0,r._inherits)(t,e),(0,r._createClass)(t,[{key:"_constructor",value:function(e){(0,r._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){(0,n.report)(n.REPORT_ACTION.EXPOSURE_VIDEO,this.props.data,this.globalConfig)}},{key:"imgLoad",value:function(){console.log("视频图片加载完成"),this.setState({imgShow:!0})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props,t=e.data,o=void 0===t?{}:t,r=e.networkType,s=void 0===r?"":r,n=o.videoProductInfos,a=(this.__state.imgShow,o.videoProductInfos&&o.videoProductInfos.length>0&&o.skuIds&&o.skuIds.length>0&&o.sourceType&&""!=o.sourceType&&o.source&&""!=o.source&&o.videoId&&""!=o.videoId);return Object.assign(this.__state,{data:o,cardShow:a,networkType:s,videoProductInfos:n}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["imgLoad","gotoMiniVideo"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/videoCard/index",o);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/videoCard/index.js");$gwx5_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_13 || [];
function gz$gwx5_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_13=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_13_1()
var tWE=_v()
_(r,tWE)
if(_oz(z,0,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.wxml'] = [$gwx5_XC_13, './pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.wxml'] = $gwx5_XC_13( './pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.js";define("pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t,r,o=require("../../../../common.js"),s=e(require("../../../../npm/@tarojs/taro-weapp/index.js")),n=e(require("../../../../base/goto.weapp.js")),i=require("../../report.js"),a=(r=t=function(e){function t(){var e,r,s,n;(0,o._classCallCheck)(this,t);for(var i=arguments.length,a=Array(i),u=0;u<i;u++)a[u]=arguments[u];return r=s=(0,o._possibleConstructorReturn)(this,(e=t.__proto__||Object.getPrototypeOf(t)).call.apply(e,[this].concat(a))),s.$usedState=["url","imgprefix","imgbase","name","sub_name","data"],s.reported=!1,s.customComponents=[],n=r,(0,o._possibleConstructorReturn)(s,n)}return(0,o._inherits)(t,e),(0,o._createClass)(t,[{key:"_constructor",value:function(e){(0,o._get)(t.prototype.__proto__||Object.getPrototypeOf(t.prototype),"_constructor",this).call(this,e),this.$$refs=new s.default.RefsArray}},{key:"componentDidMount",value:function(){this.itemIntersectionObserver()}},{key:"componentWillUnmount",value:function(){this.intersectionObserver&&this.intersectionObserver.disconnect(),this.intersectionObserver=null}},{key:"itemIntersectionObserver",value:function(){var e=this,t=this.props.data.ptag,r=void 0===t?"":t;this.isSupportObserver&&r&&(this.intersectionObserver=this.createIntersectionObserver({selector:".xiaoyuan",callback:function(t){var o=t.intersectionRatio;(void 0===o?0:o)>.5&&!e.reported&&(i.ReportManager.addPtagExposure(r),e.reported=!0,e.intersectionObserver.disconnect(),e.intersectionObserver=null)}}))}},{key:"gotoDetailPage",value:function(e){e&&(0,n.default)(e)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2],this.$prefix;var e=this.__props.data,t=void 0===e?{}:e,r=t.name,o=t.sub_name,s=t.imgbase,n=t.imgprefix,i=t.url;return Object.assign(this.__state,{url:i,imgprefix:n,imgbase:s,name:r,sub_name:o}),this.__state}}]),t}(e(require("../goods/base/index.js")).default),t.$$events=["gotoDetailPage"],t.defaultProps={data:{}},t.$$componentPath="wxapp/pages/taro/components/jd-recommend/components/xiaoyuan/index",r);exports.default=a,new(require("../../../../../../bases/component.js").JDComponent)(require("../../../../npm/@tarojs/taro-weapp/index.js").default.createComponent(a));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.js'});require("pages/taro-recommend-my/components/jd-recommend/components/xiaoyuan/index.js");$gwx5_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_14 || [];
function gz$gwx5_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'||'],[[2,'!'],[[7],[3,'recId']]],[[2,'!'],[[2,'&&'],[[2,'&&'],[[7],[3,'mpConfig']],[[6],[[7],[3,'mpConfig']],[3,'pageId']]],[[2,'!='],[[6],[[7],[3,'mpConfig']],[3,'pageId']],[1,'']]]]])
Z([3,'ex-class recommend'])
Z([[7],[3,'hidden']])
Z([[7],[3,'title']])
Z([3,'title'])
Z([[7],[3,'useCustomLayout']])
Z([3,'feeds'])
Z([[2,'==='],[1,'list'],[[7],[3,'layout']]])
Z([[7],[3,'$compid__2']])
Z([[2,'==='],[1,'waterfall'],[[7],[3,'layout']]])
Z([[7],[3,'$compid__3']])
Z([[7],[3,'hasError']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'done']])
Z([[2,'==='],[1,'text'],[[6],[[7],[3,'bottom']],[3,'type']]])
Z([[6],[[7],[3,'bottom']],[3,'value']])
Z([[2,'==='],[1,'logo'],[[6],[[7],[3,'bottom']],[3,'type']]])
Z([[7],[3,'isJXApp']])
Z([[2,'==='],[1,'custom'],[[6],[[7],[3,'bottom']],[3,'type']]])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_14=true;
var x=['./pages/taro-recommend-my/components/jd-recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_14_1()
var bYE=_v()
_(r,bYE)
if(_oz(z,0,e,s,gg)){bYE.wxVkey=1
var oZE=_v()
_(bYE,oZE)
if(_oz(z,1,e,s,gg)){oZE.wxVkey=1
}
else{oZE.wxVkey=2
var x1E=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var h5E=_v()
_(x1E,h5E)
if(_oz(z,4,e,s,gg)){h5E.wxVkey=1
}
else{h5E.wxVkey=2
var o6E=_n('slot')
_rz(z,o6E,'name',5,e,s,gg)
_(h5E,o6E)
}
h5E.wxXCkey=1
var c7E=_v()
_(x1E,c7E)
if(_oz(z,6,e,s,gg)){c7E.wxVkey=1
var o8E=_n('slot')
_rz(z,o8E,'name',7,e,s,gg)
_(c7E,o8E)
}
else{c7E.wxVkey=2
var l9E=_v()
_(c7E,l9E)
if(_oz(z,8,e,s,gg)){l9E.wxVkey=1
var a0E=_n('list')
_rz(z,a0E,'compid',9,e,s,gg)
_(l9E,a0E)
}
else if(_oz(z,10,e,s,gg)){l9E.wxVkey=2
var tAF=_n('waterfall')
_rz(z,tAF,'compid',11,e,s,gg)
_(l9E,tAF)
}
l9E.wxXCkey=1
l9E.wxXCkey=3
l9E.wxXCkey=3
}
c7E.wxXCkey=1
c7E.wxXCkey=3
var o2E=_v()
_(x1E,o2E)
if(_oz(z,12,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,13,e,s,gg)){f3E.wxVkey=1
var eBF=_n('loading')
_(f3E,eBF)
}
var c4E=_v()
_(x1E,c4E)
if(_oz(z,14,e,s,gg)){c4E.wxVkey=1
var bCF=_v()
_(c4E,bCF)
if(_oz(z,15,e,s,gg)){bCF.wxVkey=1
var oDF=_v()
_(bCF,oDF)
if(_oz(z,16,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
}
else if(_oz(z,17,e,s,gg)){bCF.wxVkey=2
var xEF=_v()
_(bCF,xEF)
if(_oz(z,18,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
else if(_oz(z,19,e,s,gg)){bCF.wxVkey=3
var oFF=_n('slot')
_rz(z,oFF,'name',20,e,s,gg)
_(bCF,oFF)
}
bCF.wxXCkey=1
}
o2E.wxXCkey=1
f3E.wxXCkey=1
f3E.wxXCkey=3
c4E.wxXCkey=1
_(oZE,x1E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
}
bYE.wxXCkey=1
bYE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/index.wxml'] = [$gwx5_XC_14, './pages/taro-recommend-my/components/jd-recommend/index.wxml'];else __wxAppCode__['pages/taro-recommend-my/components/jd-recommend/index.wxml'] = $gwx5_XC_14( './pages/taro-recommend-my/components/jd-recommend/index.wxml' );
	;__wxRoute = "pages/taro-recommend-my/components/jd-recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/taro-recommend-my/components/jd-recommend/index.js";define("pages/taro-recommend-my/components/jd-recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../common.js"),t=require("../../base/report_manager.weapp.js"),o=require("../../npm/@tarojs/taro-weapp/index.js"),r=function(e){return e&&e.__esModule?e:{default:e}}(o),n=require("./model.js"),i=require("./context.js");require("./polyfill.js");var a,s,c=require("./utils.js"),l={done:!1,showLoading:!1,hasError:!1,feedsData:[],networkType:r.default.getApp().networkType||"",silverType:!1,startTimer:0},d=(s=a=function(a){function s(){var t,o,r,n;(0,e._classCallCheck)(this,s);for(var i=arguments.length,a=Array(i),c=0;c<i;c++)a[c]=arguments[c];return o=r=(0,e._possibleConstructorReturn)(this,(t=s.__proto__||Object.getPrototypeOf(s)).call.apply(t,[this].concat(a))),r.$usedState=["$compid__2","$compid__3","recId","mpConfig","layout","hidden","title","useCustomLayout","hasError","showLoading","done","isJXApp","paging","autoLoad","__fn_on","page_recommend_id","__fn_apply","reachBottom","layoutConfig","appType","pageSize","maxPage","queryParams","onLoadSuccess","onLoadFail","__fn_call","bottom","reload","renderTitle","renderFeeds","renderBottom"],r.state=l,r.curPage=1,r.loading=!1,r.totalSize=0,r.judgeForPageScroll=function(e){e&&(r.scrollHandler&&(clearTimeout(r.scrollHandler),r.scrollHandler=null),r.scrollHandler=setTimeout(function(){r.scrollHandler=null,e()},100))},r.customComponents=["List","Waterfall","Loading"],n=o,(0,e._possibleConstructorReturn)(r,n)}return(0,e._inherits)(s,a),(0,e._createClass)(s,[{key:"_constructor",value:function(t){(0,e._get)(s.prototype.__proto__||Object.getPrototypeOf(s.prototype),"_constructor",this).call(this,t),this.$$refs=new r.default.RefsArray}},{key:"componentDidMount",value:function(){var e=this,t=this.props,o=t.recId,n=t.paging,i=t.autoLoad,a=t.hidden;if(console.log("推荐组件接收到的页面入参：",this.props),this.refPage=(0,c.getPage)(),r.default.eventCenter.on("clickGoodsGotoDetailPage",function(){e.state.startTimer>0&&e.reportExportTime()}),r.default.onNetworkStatusChange&&r.default.onNetworkStatusChange(function(t){e.setState({networkType:t.networkType})}),this.refPage){if(this.mergeLayoutConfig(),n&&this.injectOnReachBottom(),!o)return this.setState({showLoading:!1});!a&&i&&this.load(),this.listenExportTime()}}},{key:"componentWillReceiveProps",value:function(e){var t=this.props,o=this.state.feedsData,r=!(void 0===o?[]:o).length,n=r&&!t.autoLoad&&e.autoLoad,i=r&&!t.recId&&t.recId!=e.recId,a=e.reload;return!e.hidden&&a?this.onReload(e):e.hidden||!n&&!i?1!==this.curPage||e.hidden?void 0:this.load():this.onChanged(e)}},{key:"componentWillUnmount",value:function(){this.refPage=null,(0,i.setContext)(this.cmpId,null),this.cmpId=null,this.state.startTimer>0&&this.reportExportTime(),this.intersectionObserverRecommend&&(this.intersectionObserverRecommend.disconnect(),this.intersectionObserverRecommend=null)}},{key:"createIntersectionObserver",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.selector,o=void 0===t?"":t,r=e.callback,n=void 0===r?function(){}:r,i=e.options,a=void 0===i?{observeAll:!1,thresholds:[],initialRatio:0}:i,s=this.$scope&&this.$scope.createIntersectionObserver;if(s){var c=null;try{(c=s(a)).relativeToViewport({top:0,bottom:0}).observe(o,n)}catch(e){console.error(e)}return c}}},{key:"reportExportTime",value:function(){var e=this.props,o=e.recId,r=e.page_recommend_id,n=(new Date).getTime();if(this.state.startTimer>0){var i=[{flrtime:String(n-this.state.startTimer),recId:o,page_id:r&&""!=r?r:(0,c.getPageRecommendIdByRecid)(o),eventId:"W_jdgwxcx_rec_plugin_flrtime",pageId:"W_jdgwxcx_rec_plugin"}];t.ReportManager.pinLikeExposure(i),this.setState({startTimer:0})}}},{key:"listenExportTime",value:function(){var e=this;this.intersectionObserverRecommend&&(this.intersectionObserverRecommend.disconnect(),this.intersectionObserverRecommend=null),this.setState({startTimer:0}),this.intersectionObserverRecommend=this.createIntersectionObserver({selector:".recommend",callback:function(t){var o=t.intersectionRatio;(void 0===o?0:o)>0?e.setState({startTimer:(new Date).getTime()}):e.state.startTimer>0&&e.reportExportTime()}})}},{key:"componentDidShow",value:function(){var e=this;console.log("推荐组件切换加载");var t=this.state.silverType;(0,c.getUserSilverType)(t,1).then(function(o){t!=o&&e.onReload()}),this.listenExportTime()}},{key:"componentDidHide",value:function(){this.state.startTimer>0&&this.reportExportTime()}},{key:"onPullDownRefresh",value:function(){this.state.startTimer>0&&this.reportExportTime()}},{key:"onHide",value:function(){this.state.startTimer>0&&this.reportExportTime()}},{key:"injectPageScroll",value:function(){var e=this,t=this.refPage;if(t){var o=t.onPageScroll;if("function"!=typeof o)return console.error("检测到启用分页功能，但页面中未实现 onPageScroll 方法");t.onPageScroll=function(){for(var r=arguments.length,n=Array(r),i=0;i<r;i++)n[i]=arguments[i];e.judgeForPageScroll(function(){o&&o.apply(t,n),e.onScroll.apply(e,n)})}}}},{key:"injectOnReachBottom",value:function(){var e=this,t=this.refPage;if(t){var o=this.props.reachBottom,r=t[o];if("function"!=typeof r)return console.error("检测到启用分页功能，但页面中未实现 "+o+" 方法");t[o]=function(){for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];e.judgeForPageScroll(function(){r&&r.apply(t,n),e.onReachBottom.apply(e,n)})}}}},{key:"mergeLayoutConfig",value:function(){this.props.layoutConfig=(0,e._extends)({name:this.props.layout},this.props.layoutConfig),this.cmpId=this.refPage.route+"_"+this.props.recId,(0,i.setContext)(this.cmpId,{config:(0,e._extends)({},this.props,{rdLink:0,events:{onRemoveGoods:this.onRemoveGoods.bind(this)}}),exposureByPage:{}}),console.warn("[推荐组件3.11.0]"+this.props.recId+" 配置",this.props)}},{key:"load",value:function(){var t=this,o=this.props,r=o.appType,i=o.recId,a=o.pageSize,s=o.maxPage,c=o.paging,l=o.queryParams,d=o.onLoadSuccess,p=o.onLoadFail,u=o.mpConfig,h=n.getRecommendFeedsAddSilvertype;if(this.refPage&&!this.loading&&!this.done){this.loading=!0,this.setState({done:!1,showLoading:!0,hasError:!1});var g={recpos:i,clientPageId:u&&u.pageId?u.pageId:"",param:{startpos:this.totalSize,pagenum:this.curPage,pagecount:a},queryParams:l,appType:r};console.warn("[推荐组件"+i+"]正在加载第"+this.curPage+"页数据"),h(g,this.state.silverType).then(function(o){var r=o.result,n=o.response,a=o.silverType;console.warn("[推荐组件"+i+"]成功加载第"+t.curPage+"页数据"),t.totalSize+=r.length,"function"==typeof d&&t.props.onLoadSuccess.call(t.refPage,{curPage:t.curPage,maxPage:s,data:r,response:n});var l=t.state.feedsData;t.loading=!1,t.done=!c||s===t.curPage,!t.done&&t.curPage++,t.setState({showLoading:!t.done,feedsData:[].concat((0,e._toConsumableArray)(l),(0,e._toConsumableArray)(r)),silverType:a}),t.done&&setTimeout(function(){t.setState({done:t.done})},200)}).catch(function(e){console.error(e),t.loading=!1,"function"==typeof p&&t.props.onLoadFail.call(t.refPage,{curPage:t.curPage,maxPage:s}),t.setState({showLoading:!1,hasError:!0})})}}},{key:"onReload",value:function(){var e=this;this.curPage=1,this.loading=!1,this.done=!1,this.totalSize=0;var t=(0,i.getContext)(this.cmpId).config,o=void 0===t?{}:t;(0,i.setContext)(this.cmpId,{config:Object.assign(o,{rdLink:0})}),this.setState(l,function(){e.load()})}},{key:"onChanged",value:function(t){if(this.refPage){var o=!this.props.paging&&t.paging;this.props=(0,e._extends)({},this.props,t),this.mergeLayoutConfig(),o&&this.injectOnReachBottom(),this.load()}}},{key:"onScroll",value:function(){}},{key:"onReachBottom",value:function(){!this.props.hidden&&!this.done&&this.load()}},{key:"retry",value:function(){this.load()}},{key:"onRemoveGoods",value:function(e,t){var o=this.props.recId,r=this.state.feedsData,i=r.findIndex(function(e){return e.id===t});if(-1!==i){if(r.splice(i,1),this.done&&r.length<1)return this.onReload();if(!this.done&&r.length<=8)return this.load();this.setState({feedsData:r}),(0,n.removeRecommendFeed)({skuid:t,recpos:o}).then(function(){console.log("上报成功")}).catch(function(e){console.error(e)})}}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};arguments[2];var t=this.$prefix,r=(0,o.genCompid)(t+"$compid__2"),n=(0,e._slicedToArray)(r,2),i=n[0],a=n[1],s=(0,o.genCompid)(t+"$compid__3"),c=(0,e._slicedToArray)(s,2),l=c[0],d=c[1],p=this.__props,u=p.appType,h=p.title,g=p.layout,m=p.hidden,f=p.recId,v=p.mpConfig;if(!f||!v||!v.pageId||""==v.pageId)return null;var y="jd-pingou"===u,_=this.__state,P=_.done,T=_.hasError,k=_.feedsData,x=_.showLoading,C=_.networkType,I="custom"===g;return"list"===g&&o.propsManager.set({feeds:k,cmpId:this.cmpId,networkType:C},a,i),o.propsManager.set({feeds:k,cmpId:this.cmpId,networkType:C},d,l),Object.assign(this.__state,{$compid__2:a,$compid__3:d,recId:f,mpConfig:v,layout:g,hidden:m,title:h,useCustomLayout:I,hasError:T,showLoading:x,done:P,isJXApp:y}),this.__state}}]),s}(o.Component),a.$$events=["retry"],a.defaultProps={appType:"jd-pingou",autoLoad:!0,reload:!1,recId:0,paging:!1,pageSize:20,maxPage:5,layout:"waterfall",layoutConfig:{},title:"",rdConfig:{exposure:"",click:""},mpConfig:{pageId:"",goodsClickEventId:"",goodsExposureEventId:"",notGoodsClickEventId:"",notGoodsExposureEventId:""},hidden:!1,reachBottom:"onReachBottom",bottom:{type:"logo",value:""},page_recommend_id:"",queryParams:{},onLoadSuccess:function(){},onLoadFail:function(){},onClick:null,onFeedbackClick:null},a.externalClasses=["ex-class"],a.multipleSlots=!0,a.$$componentPath="wxapp/pages/taro/components/jd-recommend/index",s);exports.default=d,new(require("../../../../bases/component.js").JDComponent)(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(d));
},{isPage:false,isComponent:true,currentFile:'pages/taro-recommend-my/components/jd-recommend/index.js'});require("pages/taro-recommend-my/components/jd-recommend/index.js");