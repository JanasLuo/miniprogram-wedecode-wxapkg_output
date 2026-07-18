var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('lancer-async/base/index',{"component":true,"usingComponents":{"attention-comp":"../components/attention-comp/index","carousel-container":"../components/carousel-container/index","dacu-bubbles-big":"../components/dacu-bubbles-big/index","deep-sea-dimension":"../components/deep-sea-dimension/index","navigation-bar":"../components/navigation-bar/index","lancer-image":"../components/image/index","absolute-container":"../components/absolute-container/index","dacu-baopin-floor":"../components/dacu-baopin-floor/index","dacu-tab-feed":"../components/dacu-tab-feed/index","fixed-navigation-bar":"../components/fixed-navigation-bar/index","gfe-community-qrcode-increase-traffic":"../components/gfe-community-qrcode-increase-traffic/index","offical-account-follow":"../components/offical-account-follow/index","official-share-component":"../components/official-share-component/index","h5-game-subscribe":"../components/h5-game-subscribe/index","deep-sea-source-code":"../components/deep-sea-source-code/index","tab-container":"../components/tab-container/index","separate-city-container":"../components/separate-city-container/index","user-portrait-container":"../components/user-portrait-container/index","grid-container":"../components/grid-container/index","background":"../components/background/index","business-floor-food":"../components/business-floor-food/index","group-fission":"../components/group-fission/index","group-fission-record":"../components/group-fission-record/index","fission-activity-rule":"../components/fission-activity-rule/index","v3-join-long-press":"../components/v3-join-long-press/index","dacu-tejia":"../components/dacu-tejia/index","longpress-image":"../components/longpress-image/index","lancer-rich-text":"../components/rich-text/index","lancer-button":"../components/button/index","game-create-cipher":"../components/game-create-cipher/index","game-copy-text":"../components/game-copy-text/index","game-background":"../components/game-background/index","daily-earn-coin-browse-task":"../components/daily-earn-coin-browse-task/index","auto-jump":"../components/auto-jump/index","join-long-press":"../components/join-long-press/index","container-child":"../components/container-child/index","float-container":"../components/float-container/index","lancer-text":"../components/text/index","image-enhance":"../components/image-enhance/index","pop-window":"../components/pop-window/index","bottom-navigation":"../components/bottom-navigation/index","save-image":"../components/save-image/index","dacu-redpacket-directly":"../components/dacu-redpacket-directly/index","redpacket-big":"../components/redpacket-big/index","multistate-redpacket-big":"../components/multistate-redpacket-big/index","pepper-community-qrcode-increase-traffic":"../components/pepper-community-qrcode-increase-traffic/index","navigation-section":"../components/navigation-section/index","base-component":"./index","flash-sale":"../components/flash-sale/index","add-wechat":"../components/add-wechat/index","nine-box-lottery":"../components/nine-box-lottery/index","drawing-times":"../components/drawing-times/index","mtpt-share-button":"../components/mtpt-share-button/index","special-group-purchase":"../components/special-group-purchase/index","mtpt-single-scolling-text":"../components/mtpt-single-scolling-text/index","mtpt-lottery-pop-window":"../components/mtpt-lottery-pop-window/index","mtpt-lottery-banner":"../components/mtpt-lottery-banner/index","mtpt-call-app-bg":"../components/mtpt-call-app-bg/index","mtpt-dacu-icons":"../components/mtpt-dacu-icons/index","lottery-share-task-btn":"../components/lottery-share-task-btn/index","lottery-winner-info":"../components/lottery-winner-info/index","mtpt-dircet-lottery":"../components/mtpt-direct-lottery/index","mtpt-buttom-popup":"../components/mtpt-buttom-popup/index","mtpt-price-list":"../components/mtpt-price-list/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/absolute-container/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/add-wechat/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/attention-comp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/auto-jump/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/background/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/bottom-navigation/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/business-floor-food/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/button/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/carousel-container/index',{"component":true,"usingComponents":{"base-component":"../../base/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/common/countdown/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/common/redpacket/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/container-child/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-baopin-floor/floor/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-baopin-floor/index',{"component":true,"usingComponents":{"floor":"./floor/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-bubbles-big/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-redpacket-directly/index',{"component":true,"usingComponents":{"redpacket":"../common/redpacket/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-tab-feed/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/dacu-tejia/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/daily-earn-coin-browse-task/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/deep-sea-dimension/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/deep-sea-source-code/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/direct-lottery/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/drawing-times/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/fission-activity-rule/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/fixed-navigation-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/flash-sale/index',{"component":true,"usingComponents":{"countdown":"../common/countdown/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/float-container/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/fps-animation/fpsAnimation',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/game-background/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/game-copy-text/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/game-create-cipher/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/gfe-community-qrcode-increase-traffic/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/grid-container/index',{"component":true,"usingComponents":{"base-component":"../../base/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/group-fission-record/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/group-fission/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/h5-game-subscribe/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/image-enhance/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/join-long-press/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/longpress-image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/lottery-share-task-btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/lottery-winner-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-buttom-popup/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-call-app-bg/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-dacu-icons/dacu-icon/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-dacu-icons/index',{"usingComponents":{"dacu-icon":"./dacu-icon/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-direct-lottery/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-lottery-banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-lottery-pop-window/index',{"component":true,"usingComponents":{"direct-lottery":"../direct-lottery/index","fps-animation":"../fps-animation/fpsAnimation"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-price-list/components/coupon/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-price-list/index',{"component":true,"usingComponents":{"coupon":"./components/coupon/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-share-button/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/mtpt-single-scolling-text/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/multistate-redpacket-big/index',{"component":true,"usingComponents":{"countdown":"../common/countdown/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/navigation-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/navigation-section/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/nine-box-lottery/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/offical-account-follow/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/official-share-component/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/pepper-community-qrcode-increase-traffic/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/pop-window/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/redpacket-big/index',{"component":true,"usingComponents":{"redpacket":"../common/redpacket/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/rich-text/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/save-image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/separate-city-container/index',{"component":true,"usingComponents":{"base-component":"../../base/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/special-group-purchase/components/shop-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/special-group-purchase/index',{"component":true,"usingComponents":{"shop-card":"./components/shop-card/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/tab-container/index',{"component":true,"usingComponents":{"tab-element":"./tab-element/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/tab-container/tab-element/index',{"component":true,"usingComponents":{"base-component":"../../../base/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/text/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/user-portrait-container/index',{"component":true,"usingComponents":{"base-components":"../../base/index"}});__wxCodeSpace__.addComponentStaticConfig('lancer-async/components/v3-join-long-press/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("lancer-async/components/flash-sale/index",["lancer-async/components/flash-sale/card"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14 || [];
function gz$gwx14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_1
__WXML_GLOBAL__.ops_cached.$gwx14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flash-sale-card'])
Z([3,'baopin-card'])
Z([a,[3,'margin-left:'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'idx']],[1,3]],[1,0]],[1,0],[1,6]],[3,'rpx']])
Z([3,'top'])
Z([3,'image-component'])
Z([3,'true'])
Z([[6],[[7],[3,'card']],[3,'imageUrl']])
Z([[2,'==='],[[6],[[7],[3,'card']],[3,'bizType']],[1,'maoyan']])
Z([[6],[[7],[3,'card']],[3,'buTag']])
Z([[6],[[7],[3,'card']],[3,'saleCount']])
Z([3,'detail'])
Z([[6],[[7],[3,'card']],[3,'subTitle']])
Z([3,'price'])
Z([3,'price-line'])
Z([3,'https://p0.meituan.net/travelcube/977cdea76014293ce06dac0c0d17c81f5883.png@202w_66h_80q'])
Z([3,'price-container'])
Z(z[7])
Z([[6],[[7],[3,'card']],[3,'formatOriginPrice']])
Z([3,'skeleton'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_1
}
__WXML_GLOBAL__.ops_set.$gwx14=z;
__WXML_GLOBAL__.ops_init.$gwx14=true;
var nv_require=function(){var nnm={"m_./lancer-async/components/lottery-winner-info/index.wxml:lottery":np_1,"p_./lancer-async/components/countdown/countdown.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./lancer-async/components/countdown/countdown.wxs'] = nv_require("p_./lancer-async/components/countdown/countdown.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_timers = ({});var nv_allClear = '';var nv_firstFrameStatus = ({});function nv_countdown(nv_ownerInstance,nv_instance,nv_timerPrefix){if (nv_allClear === 'true'){nv_timers = ({});return};if (nv_firstFrameStatus[((nt_0=(nv_timerPrefix + 'timer'),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] === undefined && nv_timers[((nt_1=(nv_timerPrefix + 'timer'),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_defaultNotimeText){var nv_defaultNotimeText = nv_timers[((nt_2=(nv_timerPrefix + 'timer'),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_defaultNotimeText;var nv_style = 'visibility: visible;--countdown-str:' + '\x22' + nv_defaultNotimeText + '\x22';nv_instance.nv_setStyle(nv_style);nv_firstFrameStatus[((nt_3=(nv_timerPrefix + 'timer'),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] = false};var nv_curTime = nv_formatTime(nv_timers[((nt_4=(nv_timerPrefix + 'timer'),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_timestamp,nv_timerPrefix);if (!nv_curTime)return;;nv_instance.nv_setTimeout((function (){var nv_style = 'visibility: visible;--countdown-str:' + '\x22' + nv_curTime + '\x22';nv_instance.nv_setStyle(nv_style);nv_countdown(nv_ownerInstance,nv_instance,nv_timerPrefix)}),1000)};function nv_formatTime(nv_time,nv_timerPrefix){var nv_now = Date.nv_now();var nv_leftTime = nv_time - nv_now;var nv_h;var nv_m;var nv_s;if (nv_leftTime >= 0){nv_h = Math.nv_floor(nv_leftTime / 1000 / 60 / 60);nv_m = Math.nv_floor(nv_leftTime / 1000 / 60 % 60);nv_s = Math.nv_floor(nv_leftTime / 1000 % 60);if (nv_h < 10){nv_h = "0" + nv_h};if (nv_m < 10){nv_m = "0" + nv_m};if (nv_s < 10){nv_s = "0" + nv_s};if (nv_h === '00'){return(nv_m + ":" + nv_s)};return(nv_h + ":" + nv_m + ":" + nv_s)} else {return("")}};function nv_propsChange(nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){if (nv_newValue){var nv_timerPrefix = nv_newValue.nv_split('_')[(0)];var nv_timestamp = nv_newValue.nv_split('_')[(1)];nv_allClear = nv_newValue.nv_split('_')[(2)];var nv_defaultNotimeText = nv_newValue.nv_split('_')[(3)];nv_timers[((nt_9=(nv_timerPrefix + 'timer'),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))] = ({});nv_timers[((nt_10=(nv_timerPrefix + 'timer'),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))].nv_timestamp = nv_timestamp;nv_timers[((nt_11=(nv_timerPrefix + 'timer'),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))].nv_defaultNotimeText = nv_defaultNotimeText;nv_countdown(nv_ownerInstance,nv_instance,nv_timerPrefix)}};nv_module.nv_exports = ({nv_propsChange:nv_propsChange,});return nv_module.nv_exports;}

f_['./lancer-async/components/direct-lottery/index.wxml']={};
f_['./lancer-async/components/direct-lottery/index.wxml']['countdown'] =f_['./lancer-async/components/countdown/countdown.wxs'] || nv_require("p_./lancer-async/components/countdown/countdown.wxs");
f_['./lancer-async/components/direct-lottery/index.wxml']['countdown']();

f_['./lancer-async/components/lottery-share-task-btn/index.wxml']={};
f_['./lancer-async/components/lottery-share-task-btn/index.wxml']['countdown'] =f_['./lancer-async/components/countdown/countdown.wxs'] || nv_require("p_./lancer-async/components/countdown/countdown.wxs");
f_['./lancer-async/components/lottery-share-task-btn/index.wxml']['countdown']();

f_['./lancer-async/components/lottery-winner-info/index.wxml']={};
f_['./lancer-async/components/lottery-winner-info/index.wxml']['lottery'] =nv_require("m_./lancer-async/components/lottery-winner-info/index.wxml:lottery");
function np_1(){var nv_module={nv_exports:{}};function nv_addClass(nv_len,nv_index,nv_curIndex){var nv_classNames = '';if (nv_curIndex === nv_index){nv_classNames = 'z100 disapper'} else if ((nv_curIndex + 1) % nv_len == nv_index){nv_classNames = 'z10'} else if ((nv_curIndex + 2) % nv_len == nv_index){nv_classNames = 'z5'} else {nv_classNames = 'z1'};return(nv_classNames)};function nv_isAdjoin(nv_total,nv_index,nv_curIndex){var nv_dis = Math.nv_abs(nv_index - nv_curIndex);if (nv_dis <= 2){return(true)} else if (nv_dis >= nv_total - 2){return(true)} else {return(false)}};nv_module.nv_exports.nv_addClass = nv_addClass;nv_module.nv_exports.nv_isAdjoin = nv_isAdjoin;return nv_module.nv_exports;}

var x=['./lancer-async/components/flash-sale/card.wxml'];d_[x[0]]={}
d_[x[0]]["flash-sale-card"]=function(e,s,r,gg){
var z=gz$gwx14_1()
var b=x[0]+':flash-sale-card'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/flash-sale/card.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var cF=_mz(z,'image',['class',4,'lazyLoad',1,'src',2],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var oH=_n('view')
_rz(z,oH,'class',10,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,11,e,s,gg)){cI.wxVkey=1
}
var oJ=_n('view')
_rz(z,oJ,'class',12,e,s,gg)
var lK=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oJ,lK)
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,17,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
_(oH,oJ)
cI.wxXCkey=1
_(oB,oH)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx14_1()
var b=x[0]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/flash-sale/card.wxml"],"",1)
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
var m0=function(e,s,r,gg){
var z=gz$gwx14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/flash-sale/card.wxml'] = [$gwx14, './lancer-async/components/flash-sale/card.wxml'];else __wxAppCode__['lancer-async/components/flash-sale/card.wxml'] = $gwx14( './lancer-async/components/flash-sale/card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/components/dacu-bubbles-big/style-utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(r,t,o,n){var e=t||{},a=e.borderRadius,c=e.bigBubble,i=e.smallBubble,u=c||{},l=u.image,f=u.mainTitleColor,g=u.subTitleColor,b=i||{},d=b.image,p=b.mainTitleColor,s=b.subTitleColor;return{getContainerStyle:function(r){var t="";return r>4&&(t="overflow-x: scroll;"),o&&(t+="padding-top: ".concat(o,"rpx;")),n&&(t+="padding-bottom: ".concat(n,"rpx;")),t},getRowStyle:function(t){var o="";return t>4&&(o+="width: ".concat(185*t,"rpx;")),"double"===r&&(o+="height: 400rpx;flex-wrap: wrap;"),o},getBorderRadius:function(){return a?"border-radius: ".concat(a,"rpx;"):""},getPosition:function(r,t){var o=200*Math.floor(t/r)+10;return"top: ".concat(o,"rpx;left: ").concat(t%r*185,"rpx;")},getScale:function(r,t){return(Math.floor(t/r)+t%r)%2?"transform: scale(0.87, 0.87);":""},getBubbleStyle:function(r){return{tagBg:function(r){var t=l;return r%2&&(t=d),t?"background-image: url('".concat(t,"');"):""}(r),mainTitle:function(r){var t=f;return r%2&&(t=p),t?"color: ".concat(t,";"):""}(r),subTitle:function(r){var t=g;return r%2&&(t=s),t?"color: ".concat(t,";"):""}(r)}}}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/components/dacu-bubbles-big/style-utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/components/mtpt-lottery-pop-window/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.dateFormat=function(e){var t=new Date,n={"M+":t.getMonth()+1,"D+":t.getDate(),"h+":t.getHours(),"m+":t.getMinutes(),"s+":t.getSeconds(),"Q+":Math.floor((t.getMonth()+3)/3),S:t.getMilliseconds()};/(Y+)/.test(e)&&(e=e.replace(RegExp.$1,"".concat(t.getFullYear()).substr(4-RegExp.$1.length)));for(var r in n)new RegExp("(".concat(r,")")).test(e)&&(e=e.replace(RegExp.$1,1==RegExp.$1.length?n[r]:"00".concat(n[r]).substr("".concat(n[r]).length)));return e},exports.storage=void 0;var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});exports.storage={setItem:function(t,n){var r=getApp();if("preview"!==(r&&r.Lancer&&r.Lancer.config.env.renderType||""))try{e.setStorageSync("lancer-stoage-".concat(t),n)}catch(e){}},getItem:function(t){return new Promise((function(n){e.getStorage({key:"lancer-stoage-".concat(t),success:function(e){n(e.data)},fail:function(){n("")}})}))}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/components/mtpt-lottery-pop-window/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/components/mtpt-price-list/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});
},{isPage:false,isComponent:false,currentFile:'lancer-async/components/mtpt-price-list/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/components/special-group-purchase/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={commonAPI:"https://mapi.dianping.com/dzchannel/custom/common/operations.bin"};
},{isPage:false,isComponent:false,currentFile:'lancer-async/components/special-group-purchase/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/components/special-group-purchase/utils/solveData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.promotionTypes=void 0,exports.solveDataFun=function(e){try{var t=(e.data||{}).operationCardList,r=((void 0===t?[]:t)[0]||{}).cardList;return(void 0===r?[]:r).map((function(e){var t=e.product,r=t.jumpUrl,o=void 0===r?"":r,i=t.price,p=void 0===i?"":i,u=t.name,a=void 0===u?"":u,d=t.productId,c=void 0===d?"":d,n=t.headPic;return{jumpUrl:o,price:p,name:a,picture:(void 0===n?{}:n).picture,productId:c}}))}catch(e){return[]}},exports.xxx=function(){};exports.promotionTypes={discount:{bu_code:"xx",area_title:"特价团",item_type:"",jump_url:""},groupMeal:{bu_code:"xx",area_title:"3.9起吃外卖",item_type:"",jump_url:""},sale:{bu_code:"休娱",area_title:"9.9特卖",item_type:"团单",jump_url:"https://awp.meituan.com/gfe/mrn-joy-subhome/rn_gcbu_joy-web-subpage/index.html?templateKey=nib.general.joy_lowest_price&dz_deal_id="}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/components/special-group-purchase/utils/solveData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'lancer-async/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/bu-venue.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/slicedToArray"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("./utils.js"),o="/ipromotion/cube/toc/summary/buVenueV2",c=[".png",".jpg",".jpeg",".gif"],i={daocan:{text:"到店吃",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},food:{text:"点外卖",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},super_market:{text:"点外卖",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},youxuan:{text:"站点自提",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},maicai:{text:"自营",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},tuanhaohuo:{text:"快递到家",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},menpiao:{text:"景点",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},zhusu:{text:"订酒店",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},maoyan:{text:"看电影",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},"unified-health":{text:"美团买药",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},game:{text:"美团游戏",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},tuangou:{text:"团购",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},shangou:{text:"30分钟达",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"},liren:{text:"到店体验",color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"}},u={daocan:{text:"团购",color:"#FFFFFF",background:"#FF5500"},xiuyu:{text:"团购",color:"#FFFFFF",background:"#FF5500"},liren:{text:"团购",color:"#FFFFFF",background:"#FF5500"},jiehun:{text:"团购",color:"#FFFFFF",background:"#FF5500"},qinzi:{text:"团购",color:"#FFFFFF",background:"#FF5500"},food:{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},shangou:{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},super_market:{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},maicai:{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},waimai:{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},"unified-health":{text:"外卖",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},youxuan:{text:"自提",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},tuanhaohuo:{text:"快递",color:"#FFFFFF",background:"#01C288"},bike:{text:"单车",color:"rgba(0, 0, 0, 0.8)",background:"#FFDD00"},zhusu:{text:"预订",color:"#FFFFFF",background:"#0A77F5"},"zhusu-new":{text:"预订",color:"#FFFFFF",background:"#0A77F5"},menpiao:{text:"预订",color:"#FFFFFF",background:"#0A77F5"},maoyan:{text:"预订",color:"#FFFFFF",background:"#0A77F5"},game:{text:"美团游戏",color:"#FFFFFF",background:"#0A77F5"},tuangou:{text:"团购",color:"#FFFFFF",background:"#FF5500"}},g={day:"日销量",month:"月销量",quarter:"季度销量",halfyear:"半年销量",year:"年销量",history:"历史总销量"};function l(){var e=getApp().globalData.sysInfo,t=e.platform,r=void 0===t?"":t,n=e.model,a=void 0===n?"":n;if(r=r.toLowerCase(),a=a.toLowerCase(),r.indexOf("ios")>-1){if(a.includes("iphone"))return"iphone";if(a.includes("ipad"))return"ipad"}else if(r.indexOf("android")>-1)return"android";return""}function d(){return s.apply(this,arguments)}function s(){return(s=n(e().mark((function r(){var n,o,c,i,u,g,d,s,F,b,f,m,p,x,h,k,v,y,T=arguments;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=T.length>0&&void 0!==T[0]?T[0]:{},o=getApp(),c=o.globalData||{},i=c.token,u=c.userId,g=c.uuid,d=void 0===g?"uuidnull":g,e.next=5,(0,a.getCityInfo)();case 5:return s=e.sent,F=s.id,e.next=9,(0,a.getLocalCity)();case 9:return b=e.sent,f=b.id,e.next=13,(0,a.getLatAndLng)();case 13:return m=e.sent,p=m.lat,x=m.lng,p=Math.floor(100*p)/100,x=Math.floor(100*x)/100,h=l(),k=["iphone","ipad"].includes(h)?"WX_APP_IOS":"WX_APP_ANDROID",v=n.sameModuleIndex,isNaN(Number(v))?delete n.sameModuleIndex:n.sameModuleIndex=v,y=t(t({lat:p,lng:x,limit:60,offset:0,cityId:F,clientType:h,clientVersion:"11.0.201",locationCityId:f,clientTypeEnum:k,traceid:"",globalId:"",token:i||"",userId:u||-1,uuid:d||"uuidnull","bizData[globalId]":"","bizData[requestTargetIdList]":"","bizData[displayedTargetIdList]":"",sourceType:"MEI_TUAN",saleReplace:!0},y),n),e.abrupt("return",y);case 24:case"end":return e.stop()}}),r)})))).apply(this,arguments)}function F(e){if("wai_mai"===e.biz&&"TYPE_POI"===e.itemType)return e.extension&&e.extension.saleCountDesc?e.extension.saleCountDesc:"";var t="";return e.saleRange<=10?"":e.saleCountUnit?(e.saleRange&&(t=g[e.saleCountUnit]||""),"".concat(t," ").concat(e.saleRange)):""}function b(e){var t=e||{},r=t.score,n=t.biz,a=t.extension;return"maoyan"===n?a&&a.movieScore||"":r>3.5?"".concat(r,"分"):""}function f(e){var t=(e||{}).promotionPrice;return t>0?String(t).split("."):0}function m(e,t){var r=(e||{}).saleCountUnit;return"baopinFloor"===t?g[r]?"已售":"":g[r]||""}function p(e){if(!e)return"";var t=e.distance;return t>0&&t<1e3?"".concat(t,"m"):t>=1e3&&t<2e5?"".concat((t/1e3).toFixed(1),"km"):""}function x(e){if(!e)return"";var t=e.deliveryTime;return t>300||t<0?"":"".concat(t,"分钟送达")}function h(e){if(!e)return"";var t=e.distance;return t>0&&t<1e3?"".concat(t,"m"):t>=1e3?"".concat((t/1e3).toFixed(1),"km"):""}var k={youxuan:"站点自提",maicai:"小象超市",tuanhaohuo:"美团电商"};module.exports={getParams:d,getVenueData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(t){d(e).then((function(e){a.wx.request({url:"".concat("https://cube.meituan.com").concat(o),data:e,header:{"content-type":"application/x-www-form-urlencoded"},method:"POST",success:function(e){t(e)},fail:function(){t({})}})}))}))},formatCardImgUrl:function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,n=0;n<c.length;n++){var a=c[n];if(e.indexOf(a)>-1){e=e.split(a)[0]+a;break}}if(-1!==e.indexOf(".bmp")&&(e="".concat(e,"@format=jpeg")),t&&r){var o=/w.h/g;o.test(e)&&(e=e.replace(o,"".concat(t,".").concat(r))),e.indexOf(".gif")>-1&&e.replace("p0.meituan.net","p0.meituan.net/".concat(t,".").concat(r)),-1===e.indexOf("@")&&(e="".concat(e,"@".concat(t,"w_").concat(r,"h_80q_1e_1c")))}return e},getItemSubTitle:function(e){var t=e||{},r=t.biz,n=t.marketTag,a="",o=b(e);if("unified-health"===r){a=o?e.discountTag?"".concat(o," | ").concat(e.discountTag):"".concat(o," | ").concat(F(e)):e.discountTag?e.discountTag:F(e)}else if("game"===r&&n)a=e.marketTag.length>12?e.discountTag:e.marketTag;else{var c=F(e);"super_market"===r&&c&&(a=c),o&&c?a="".concat(o," | ").concat(c):o?a=o:c&&(a=c)}return a},getFormatMarketTag:function(e){var t=(e||{}).marketTag,r=void 0===t?"":t;return r?r.includes("新人专享")?"新人专享":r.includes("第二份半价")?"第二份半价":"省":"省"},getDiscount:function(e){var t,n=f(e);if(n instanceof Array){var a=r(n,2),o=a[0],c=void 0===o?0:o,i=a[1],u=void 0===i?0:i;t=parseFloat("".concat(c,".").concat(u))}else t=n;var g=function(e){var t=e||{},r=t.biz,n=t.counterPrice,a=t.promotionPrice;return"maoyan"===r?1:-1===n||-1===a||n<=a?0:n}(e);if(!g)return 0;var l=parseFloat((g-t).toFixed(2));return l?String(l).split("."):[]},getPresentPrice:function(e){var t=f(e);return t instanceof Array?t:0},getOriginPrice:function(e){return e&&e.counterPriceMasked||""},getBuTag:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=e||{},n=r.biz;return t?u[n]||{}:i[n]||{text:p(e),color:"rgba(255, 255, 255, 0.84);",background:"rgba(0, 0, 0, 0.2)"}},getSubBuTag:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!e)return"";var r=e.discountTag,n=e.extension,a=e.biz,o=n||{},c=o.saleInfo,i=o.movieScore,u=p(e),g=x(e),l=h(e);return t?{daocan:r,food:g,super_market:g,youxuan:u,maicai:g,tuanhaohuo:u,menpiao:"",zhusu:c,maoyan:i,"unified-health":g,tuangou:l}[a]||"":{daocan:r,super_market:r,food:g,maicai:g,youxuan:u,tuanhaohuo:u,zhusu:c,maoyan:i}[a]||""},getSaleCountUnit:m,getScoreSaleCount:function(e){var t=e.saleCount,r=t>0?t>9999?"1w+":t:0,n=m(e),a=b(e),o=r&&n?"".concat(n).concat(r):"";return"".concat(a).concat(a&&o?" | ":"").concat(o)},getDeliveryTime:x,getDistance:p,getSpecialDesc:function(e){var t,r=e.extension,n=e.promotionPrice||e.mtPrice||e.counterPrice;if(r&&r.price_info)try{t=JSON.parse(r.price_info)}catch(e){}if(t){var a=t.skuActualPriceInfo;if(a&&a.skuCount&&a.skuCount>=2&&a.actualPrice)return{price:a.actualPrice,skuCountText:"".concat(a.skuCount).concat(a.unitText||"件")}}var o=function(e){var t=e.extension,r=[];if(t&&t.promotion_tags)try{r=JSON.parse(t.promotion_tags)}catch(e){}if(r.length){var n=r.find((function(e){return 117===e.id}));if(n&&n.desc){var a={};try{a=JSON.parse(n.desc)}catch(e){}return Array.isArray(a.formatText)&&a.formatText.length?a.formatText[0]:""}}return""}(e);return n&&o?{price:n,promotionTag:o}:n?{price:n}:null},getItemName:function(e){var t="";return"unified-health"===e.biz?t=e.itemName:(k[e.biz]?t+=k[e.biz]:e.merchantName&&(t+=e.merchantName),t+=" ".concat(e.itemName)),t},getFeedPrice:function(e){return e&&e.promotionPriceMasked||""},getShowCounterPrice:function(e){return!!e&&("youxuan"!==e.biz&&(!(String(e.promotionPriceMasked).length>4||String(e.counterPriceMasked).length>4)&&e.promotionPriceMasked!==e.counterPriceMasked))}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/bu-venue.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/debounce.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.debounce=function(e,t,u){var n;return function(){var o=this,r=arguments,i=u&&!n;clearTimeout(n),n=setTimeout((function(){n=null,u||e.apply(o,r)}),t),i&&e.apply(o,r)}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/debounce.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/getHost.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getWebHost=exports.getHost=exports.getEnv=void 0;exports.getHost=function(t){var e="";switch(t){case"test":e="http://mf.travel.test.meituan.com";break;case"staging":case"dev":e="http://test.i.meituan.com";break;default:e="https://cube.meituan.com"}return e},exports.getWebHost=function(t){var e="";switch(t){case"test":case"staging":case"dev":e="http://web.wpt.test.meituan.com";break;default:e="https://web.meituan.com"}return e};var t=getApp().Lancer.config;exports.getEnv=function(e){return("preview"===t.env.renderType?"local":e.indexOf("test")>=0?"test":e.indexOf("staging")>=0?"staging":"prod")||"prod"};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/getHost.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/login-status.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLogin=void 0;exports.isLogin=function(){return!!(getApp().globalData||{}).token};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/login-status.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/static-map.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.staticResourceMap=exports.default=void 0;var e=exports.staticResourceMap={"https://p0.meituan.net/annualsummary/9de86a1fa0e10d17e40349d2dfb68eaa58623.png":"static/images/tab-lancer-lottery-bg.png"};exports.default=e;
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/static-map.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/task-center.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportEvent=exports.receiveTask=exports.receiveAndOpUserTask=exports.lotteryStatus=exports.getTask=exports.UserTaskStatus=exports.UserSubTaskStatus=exports.LOTTERY_STATUS=void 0;var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/objectWithoutProperties"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),s=require("./getHost.js"),o=["pageId"],a="/topcube/api/toc/taskCenter/getUserTasks",E="/topcube/api/toc/taskCenter/receiveUserTask",p="/topcube/api/toc/taskCenter/reportUserEvent",n="/topcube/api/toc/taskCenter/receiveAndOpUserTask",u=(exports.UserTaskStatus={CAN_RECEIVE:"CAN_RECEIVE",FORBID_RECEIVE:"FORBID_RECEIVE",RECEIVED:"RECEIVED",OVERDUE:"OVERDUE"},exports.UserSubTaskStatus={GOING:"GOING",REACHED:"REACHED",CLOSED:"CLOSED",CAN_REACH:"CAN_REACH"},exports.LOTTERY_STATUS={HAS_LOTTERY_CHANCE:1,HAS_SHARE_CHANCE:2,NO_LOTTERY_CHANCE:3}),c=(exports.lotteryStatus={status:u.HAS_Lottery_CHANCE},function(a,E){return new Promise((function(p){var n=E||{},u=n.pageId,c=t(n,o),i=(0,s.getEnv)(u),C="".concat((0,s.getHost)(i)).concat(a),T=Number(u.match(/\d+/));(0,r.request)({url:"".concat(C,"?k=").concat(T),method:"POST",useSign:!0,data:e(e({},c),{},{sourceActivityId:T}),success:function(e){p(e.data)}})}))});exports.getTask=function(e){return c(a,e)},exports.receiveTask=function(e){return c(E,e)},exports.receiveAndOpUserTask=function(e){return c(n,e)},exports.reportEvent=function(e){return c(p,e)};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/task-center.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/url-format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../@babel/runtime/helpers/slicedToArray");function e(e){var o=e&&e.indexOf("?")||-1;if(-1===o)return{};for(var t={},c=e.slice(o+1).split("&"),i=0;i<c.length;i++){var d=c[i]&&c[i].split("=")||[null,null],r=a(d,2),s=r[0],n=r[1];s&&(t[s]=n)}return t}module.exports={qparams:e,getWxUrl:function(a,o){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",c="",i=e(o);switch(a){case"DAOZONG_DEAL":var d=i.did;c="/gnc/pages/grouping/index?id=".concat(d);break;case"LVYOU_MENPIAO_DEAL":var r=i.dealId,s=i.did;c="/ticket/pages/deal/index?dealId=".concat(r||s);break;case"FILM":c="/movie/pages/cinema/movie?movieId=".concat(i.movie_id);break;case"HOTEL_POI":c="/hotel/pages/poi/poi?poiId=".concat(i.id);break;case"DAOCAN_DEAL":var n=i.did;c="/food/pages/mt/deal/deal?dealId=".concat(n);break;case"PRODUCT":var p=i.shopid;c="/mt/pages/poi/poi?id=".concat(p);break;case"SPU_WAIMAI":var u=i.poi_id_str,I=i.spu_id;c="/waimai/pages/restaurant/restaurant?poi_id_str=".concat(u,"&spu_id=").concat(I);break;case"SKU_YOUXUAN":var _=i.targetPath;c="/youxuan".concat(decodeURIComponent(_));break;case"SKU_MALL":var l=i.targetPath,g=decodeURIComponent(l),m=t?g.replace(/g_source=(\d+)/i,"g_source=".concat(t)):g,v=e(g),k=v.poiId,U=v.spuId;c=0===g.indexOf("/")?m:"/mtMall/pages/commodityDetail/index?poiId=".concat(k,"&spuId=").concat(U).concat(t?"&g_source="+t:"");break;case"SKU_LINGSHOU":var O=i.targetPath,b=void 0===O?"":O,A=i.poiId,D=i.poiList,h=i.sku_id,L=i.recommendSkuIds,P=i.skuIds,x=e(decodeURIComponent(b)),S=x.protocol,f=void 0===S?"":S,N=e(decodeURIComponent(f)),C=N.poiId,E=N.sku_id;c="/maicai/pages/skuDetail/index?originalPoiId=".concat(A||C||D,"&skuId=").concat(E||L||P||h);break;case"POI_LVYOU":var M=i.poiId;c="/ticket/mpvue-pages/pages/poi/poi?poiId=".concat(M);break;case"SPU_SHANGOU":case"SKU_YIYAO":var R=i.poi_id_str,Y=i.spu_id;c="/shangou/pages/restaurant/restaurant?poi_id_str=".concat(R,"&spu_id=").concat(Y,"&gsource=medmttools");break;case"POI_BNB":var K=i.productId,y=i.startDate,G=i.endDate;c="/zhenguo/pages/product/simple?productId=".concat(K,"&startDate=").concat(y,"&endDate=").concat(G)}return c}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/url-format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/utils-redpacket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("./utils.js"),i={test:"http://mf.travel.test.meituan.com",local:"http://yapi.sankuai.com/mock/10436",prod:"https://cube.meituan.com"};function a(){return u.apply(this,arguments)}function u(){return(u=r(t().mark((function e(){var r,i,a,u,p,d;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c();case 3:return r=e.sent,e.next=6,o();case 6:return i=e.sent,a=i.cityId,u=i.realCityId,e.next=11,(0,n.getServerTime)();case 11:return p=e.sent,e.next=14,s();case 14:return d=e.sent,e.abrupt("return",Promise.resolve({cityId:a,userInfo:r,realCityId:u,serverTime:p,riskControl:d}));case 18:return e.prev=18,e.t0=e.catch(0),(0,n.msgReport)({sec_category:"直接抽奖组件获取系统信息失败",content:JSON.stringify(e.t0)}),e.abrupt("return",Promise.resolve({}));case 22:case"end":return e.stop()}}),e,null,[[0,18]])})))).apply(this,arguments)}function o(){return Promise.all([(0,n.getCityInfo)(),(0,n.getLocalCity)()]).then((function(t){var r=e(t,2),n=r[0],i=r[1];return{cityId:n.id,realCityId:i.id}})).catch((function(e){return(0,n.msgReport)({sec_category:"直接抽奖组件获取地址位置cityInfo失败",content:JSON.stringify(e)}),{cityId:1,realCityId:1}}))}function s(){var e=getApp(),t=e.globalData,r=t.userId,n=t.uuid,i=t.appid,a=t.openId;return new Promise((function(t){e.finger.then((function(e){e.finger.g((function(e){t({platform:13,partner:198,userid:r,uuid:n,wxRiskLevel:{appid:i,openid:a,mchid:1399386702},appletsFingerprint:e})}))}))}))}function c(){var e=getApp();return new Promise((function(t){e.login?e.login((function(){var e=getApp().globalData,r=e.uuid,n=e.userId,i=e.token;t({uuid:r,userId:n,token:i})})):t({})}))}module.exports={preRedPacketRequest:function(e,a){return new Promise(function(){var u=r(t().mark((function r(u,o){var s,c,p,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,n.getServerTime)();case 2:s=t.sent,c=getApp().globalData.userId,p=(0,n.guid)(),d={playWaySecrets:e,sourceType:"MEI_TUAN",userId:c,requestTime:s,nonceRandom:p,requestSign:(0,n.weBtoa)("playWaySign,"+(0,n.weBtoa)(s+","+p))},l=(0,n.getEnv)(a),n.wx.request({url:"".concat(i[l],"/topcube/api/toc/playWay/preSendCoupon"),method:"post",data:d,success:function(e){u(e)},fail:function(){o("预请求接口失败")}});case 8:case"end":return t.stop()}}),r)})));return function(e,t){return u.apply(this,arguments)}}())},redeemRedpacket:function(e,u){return new Promise(function(){var o=r(t().mark((function r(o){var s,c,p,d,l,f,m,y,g,v,I,w,h;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a();case 2:if(s=t.sent,c=s.cityId,p=s.userInfo,d=void 0===p?{}:p,l=s.realCityId,f=s.serverTime,m=s.riskControl,y=d.uuid,g=d.userId,v=d.token,g){t.next=7;break}return t.abrupt("return",o({code:-1001}));case 7:I=(0,n.guid)(),w={playWaySecrets:e,userId:g,sourceType:"MEI_TUAN",uuid:y,positionCityId:l,visitCityId:c,requestTime:f,nonceRandom:I,cubeActivityUrl:"/lancer/index?scene=".concat(u,"&mina_name=mt-weapp"),requestSign:(0,n.weBtoa)("playWaySign,"+(0,n.weBtoa)(f+","+I)),riskForm:(0,n.weBtoa)(JSON.stringify(m))},h=(0,n.getEnv)(u),n.wx.request({url:"".concat(i[h],"/topcube/api/toc/playWay/sendCoupon?mini_program_token=").concat(v),method:"post",header:{"Content-Type":"application/x-www-form-urlencoded"},useSign:!0,data:w,success:function(e){return 200===e.statusCode?o(e.data):o({code:-10})},fail:function(e){return o({code:-10,msg:e.message})}});case 11:case"end":return t.stop()}}),r)})));return function(e){return o.apply(this,arguments)}}())}};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/utils-redpacket.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/interopRequireWildcard").default,n=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/defineProperty"),i=require("../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../npm/@mtfe/mt-weapp-city/index.js")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),u=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),c=require("./url-format.js"),s=t(require("../../utils/pt-report.js")),f=require("../../utils/find-page.js"),g={base64:require("../../npm/crypto-js/enc-base64.js"),utf8:require("../../npm/crypto-js/enc-utf8.js")};var l={lastUpdateTime:0,timeDiff:0};var p={setItem:function(e,t){var n=getApp();if("preview"!==(n&&n.Lancer&&n.Lancer.config.env.renderType||""))try{o.wx.setStorageSync("lancer-stoage-".concat(e),t)}catch(e){}},getItem:function(e){return new Promise((function(t){o.wx.getStorage({key:"lancer-stoage-".concat(e),success:function(e){t(e.data)},fail:function(){t("")}})}))}};module.exports={wx:o.wx,ptReport:s,request:o.request,getCityId:function(){return new Promise((function(e){a.getCityInfo().then((function(t){var n=t.id;e({ci:n})})).catch((function(){e({ci:0})}))}))},getCityInfo:function(){return a.getCityInfo()},getLocation:function(){return a.getLocation()},getLocalCity:function(){return a.getLocalCity()},getLatAndLng:function(){return new Promise((function(e){a.getLocation().then((function(t){var n=t.latitude,r=t.longitude;e({lat:n,lng:r})})).catch((function(){e({lat:0,lng:0})}))}))},getMarsLocation:function(){return a.getMarsLocation().then((function(e){var t=e||{};return{lat:t.latitude,lng:t.longitude}})).catch((function(){return{lat:0,lng:0}}))},getServerTime:function(){return new Promise((function(e){var t=+new Date+l.timeDiff;t-l.lastUpdateTime<18e4?e(t):o.wx.request({url:"https://cube.meituan.com/ipromotion/cube/toc/component/base/getServerCurrentTime",method:"GET",success:function(t){var n=t&&t.data&&t.data.data||0;if(!n){var r=t&&t.header&&t.header.date||0;n=+new Date(r.replace(/-/g,"/"))}l.lastUpdateTime=n,l.timeDiff=n-+new Date,e(n)},fail:function(){l.lastUpdateTime=0,l.timeDiff=0-+new Date,e(0)}})}))},getEnv:function(e){var t;return e.indexOf("dev")>=0?t="local":e.indexOf("test")>=0&&(t="test"),t||"prod"},qparams:c.qparams,getJumpUrl:function(e,t){return e&&"[object Object]"!==e?e:t&&"object"===n(t)&&Object.keys(t).length>0&&t.value?JSON.stringify(t):""},getFullPagePath:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=e,r=Object.keys(t);if(r.length>0){var i=!0;r.forEach((function(e){n=n+(i?"?":"&")+e+"="+t[e],i=!1}))}return n},handleJump:function(e,t){if(!e)return!1;try{e=JSON.parse(e)}catch(e){}if("string"==typeof e){var r;if(0===e.indexOf("knbwxmini://main")){var a=(0,c.qparams)(e).path;r=decodeURIComponent(a)}else 0===e.indexOf("http")?r="/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(e)):0===e.indexOf("/")?r=e:e.indexOf("#");return r?o.wx.navigateTo({url:r}):o.wx.showToast({title:e,icon:"none",duration:2e3}),!0}if("object"===n(e)){var u=e,s=u.type,f=u.value,g=u.event,l=u.props,p=void 0===l?{}:l,d=u.uuid,m={to:"navigateTo",back:"navigateBack",tab:"switchTab",launch:"reLaunch",redirect:"redirectTo"};if(m[s]){if(!f)return!1;o.wx[m[s]]({url:f})}else"emit"===s?t&&t.event.emit(f):"string"==typeof g&&"object"===n(p)&&t&&d&&t.event.emit(d,i(i({},p),{},{$uuid:d}));return!0}},msgReport:function(e){var t=e.content,n=e.sec_category,r=getApp();r.owl&&r.owl.error&&r.owl.error.pushError({sec_category:n,content:t,category:"jsError",level:"info"},!0)},lxReport:function(e){var t=e.type,n=e.cid,a=e.category,o=e.bid,c=e.valLab,s=void 0===c?{}:c,g=e.options,l=void 0===g?{}:g,p=e.tag,d=void 0!==p&&p,m=e.ctx;if(n&&(l.cid=n),a&&(l.category=a),"PV"===t)u.default.pageView(n,s,l);else if("PD"===t)u.default.pageDisappear();else if("MC"===t){if(d&&m){var h=(0,f.findPage)(m);u.default.setTagWithCtx(h,a,r({},n,i({bid:o},s)))}u.default.moduleClick(o,s,l)}else"MV"===t&&u.default.moduleView(o,s,l)},guid:function(){var e=function(){return Math.floor(65536*(1+Math.random())).toString(16).substring(1)};return e()+e()+"-"+e()+"-"+e()+"-"+e()+"-"+e()+e()+e()},weBtoa:function(e){e=String(e);var t=g.utf8.parse(e);return g.base64.stringify(t)},formateDate:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"YYYY-MM-DD hh:mm:ss";if("object"!==n(e))return"";if("function"!=typeof e.getFullYear)return"";var r,i={"Y+":e.getFullYear().toString(),"M+":(e.getMonth()+1).toString(),"D+":e.getDate().toString(),"h+":e.getHours().toString(),"m+":e.getMinutes().toString(),"s+":e.getSeconds().toString()},a=t;for(var o in i)(r=new RegExp("("+o+")").exec(t))&&(a=a.replace(r[1],1===r[1].length?i[o]:i[o].padStart(r[1].length,"0")));return r?a:""},getPageOptions:function(){if(!getCurrentPages)return{};var e=getCurrentPages(),t=(e[e.length-1]||{}).options;return void 0===t?{}:t},dateFormat:function(e){var t=new Date,n={"M+":t.getMonth()+1,"D+":t.getDate(),"h+":t.getHours(),"m+":t.getMinutes(),"s+":t.getSeconds(),"Q+":Math.floor((t.getMonth()+3)/3),S:t.getMilliseconds()};for(var r in/(Y+)/.test(e)&&(e=e.replace(RegExp.$1,"".concat(t.getFullYear()).substr(4-RegExp.$1.length))),n)new RegExp("(".concat(r,")")).test(e)&&(e=e.replace(RegExp.$1,1==RegExp.$1.length?n[r]:"00".concat(n[r]).substr("".concat(n[r]).length)));return e},storage:p};
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("lancer-async/utils/webp-enable.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.webpEnabled=function(){var r=e.getSystemInfoSync();if(!r)return!1;var t=r.platform,n=r.version,i=r.environment,a=r.system,o=void 0===a?"":a,s="ios"===t;if("windows"===t||"mac"===t||"wxwork"===i)return!1;if(!s)return!0;var p=o.split(" ")[1],u=n;if(s&&p&&u&&parseFloat(p)>=14&&parseFloat(u)>=8)return!0;return!1};var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});
},{isPage:false,isComponent:false,currentFile:'lancer-async/utils/webp-enable.js'});$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'compVisible']],[[7],[3,'newTree']]],[[2,'>'],[[6],[[7],[3,'newTree']],[3,'length']],[1,0]]])
Z([[7],[3,'newTree']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[8],'_lancerName',[[6],[[7],[3,'item']],[3,'name']]],[[8],'slotName',[[6],[[7],[3,'item']],[3,'slotName']]]],[[10],[[6],[[7],[3,'item']],[3,'props']]]],[[8],'children',[[6],[[7],[3,'item']],[3,'children']]]],[[8],'dataProps',[[6],[[7],[3,'item']],[3,'props']]]])
Z([3,'base'])
Z(z[4])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-attention-comp']])
Z([[7],[3,'displayForm']])
Z([[7],[3,'lancer']])
Z([[7],[3,'mainAvatar']])
Z([[7],[3,'mainButton']])
Z([[7],[3,'mainJumpUrl']])
Z([[7],[3,'mainMessage']])
Z([[7],[3,'mainTitle']])
Z([[7],[3,'pageCID']])
Z([[7],[3,'secondAvatar']])
Z([[7],[3,'secondButton']])
Z([[7],[3,'secondJumpUrl']])
Z([[7],[3,'secondMessage']])
Z([[7],[3,'secondOpen']])
Z([[7],[3,'secondTitle']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-carousel-container']])
Z(z[8])
Z([[7],[3,'spotStyle']])
Z([[7],[3,'children']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-dacu-bubbles-big']])
Z([[7],[3,'CID']])
Z([[7],[3,'bubbleCount']])
Z([[7],[3,'bubbleDetail']])
Z([[7],[3,'bubbleIndex']])
Z([[7],[3,'bubbleRow']])
Z([[7],[3,'bubbleSpeed']])
Z([[7],[3,'keywords']])
Z(z[8])
Z([[7],[3,'paddingBottom']])
Z([[7],[3,'paddingTop']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-deep-sea-dimension']])
Z([[7],[3,'bgForUpperWX8']])
Z([[7],[3,'bgImageWithQrcode']])
Z([[7],[3,'corpId']])
Z([[7],[3,'dimensionType']])
Z([[7],[3,'groupCode']])
Z(z[8])
Z([[7],[3,'orgId']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-navigation-bar']])
Z([[7],[3,'bgColor']])
Z([[7],[3,'fixed']])
Z([[7],[3,'fontWeight']])
Z(z[8])
Z([[7],[3,'leftBtnColor']])
Z([[7],[3,'leftBtnPath']])
Z([[7],[3,'showLeftBtn']])
Z([[7],[3,'title']])
Z([[7],[3,'titleColor']])
Z([[7],[3,'zIndex']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-navigation-bar']])
Z(z[45])
Z([[7],[3,'bgGradientColor']])
Z(z[46])
Z(z[47])
Z(z[8])
Z(z[49])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[7],[3,'titleSize']])
Z(z[54])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-image']])
Z([[7],[3,'anchor']])
Z([[7],[3,'height']])
Z([[7],[3,'href']])
Z(z[71])
Z([[7],[3,'image']])
Z(z[8])
Z([[7],[3,'supportReplace']])
Z([[7],[3,'val_lab']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-image']])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[71])
Z(z[73])
Z(z[8])
Z([3,'lancer-component-mtpt-image'])
Z(z[75])
Z(z[76])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-absolute-container']])
Z([[7],[3,'absoluteContainerPoint']])
Z(z[70])
Z(z[8])
Z([[7],[3,'offsetx']])
Z([[7],[3,'offsety']])
Z([[7],[3,'point']])
Z([[7],[3,'width']])
Z(z[54])
Z([[7],[3,'zSwitch']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-absolute-container']])
Z(z[90])
Z(z[70])
Z(z[8])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[96])
Z(z[54])
Z(z[98])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-absolute']])
Z(z[70])
Z(z[8])
Z(z[93])
Z(z[94])
Z([[7],[3,'position']])
Z(z[96])
Z([[7],[3,'zindex']])
Z([1,true])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-dacu-baopin-floor']])
Z([[7],[3,'activityId']])
Z([[7],[3,'autoplay']])
Z([[7],[3,'colorConfig']])
Z([[7],[3,'containerStyleConfig']])
Z([[7],[3,'floorConfig']])
Z(z[8])
Z([[7],[3,'moreConfig']])
Z([[7],[3,'noDataStyle']])
Z([[7],[3,'scene']])
Z([[7],[3,'tabStyle']])
Z([[2,'||'],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-tab-feed']],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-tab-feed-v1']]])
Z(z[122])
Z(z[45])
Z([[7],[3,'cardText']])
Z([[7],[3,'dataProps']])
Z([[7],[3,'douDiColor']])
Z([[7],[3,'fixedID']])
Z([[7],[3,'footerText']])
Z(z[8])
Z([[7],[3,'_lancerName']])
Z([[7],[3,'tabConfig']])
Z([[7],[3,'urlExtraConfig']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-fixed-navigation-bar']])
Z(z[45])
Z(z[46])
Z([[7],[3,'initialLeftBtnColor']])
Z([[7],[3,'initialTitleColor']])
Z([[7],[3,'isCustom']])
Z(z[8])
Z(z[49])
Z([[7],[3,'leftBtnColorGradient']])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z([[7],[3,'titleColorGradient']])
Z(z[54])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-gfe-community-qrcode-increase-traffic']])
Z([[7],[3,'bgImage']])
Z([[7],[3,'defaultQRCodeImage']])
Z(z[8])
Z([[7],[3,'mtWXAppSwitch']])
Z([[7],[3,'qrCodeImageConfig']])
Z([[7],[3,'wxAppOpenMode']])
Z([[7],[3,'wxRedirectPath']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-offical-account-follow']])
Z([[7],[3,'autoHideTime']])
Z([[7],[3,'avatar']])
Z([[7],[3,'buttonText']])
Z([[7],[3,'introduction']])
Z([[7],[3,'jumpPath']])
Z(z[8])
Z([[7],[3,'lxCategory']])
Z([[7],[3,'name']])
Z([[7],[3,'openId']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-official-share-component']])
Z(z[8])
Z([[7],[3,'oceanInfo']])
Z([[7],[3,'shareInfo']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-h5-game-subscribe']])
Z(z[8])
Z([[7],[3,'subscribe']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-deep-sea-source-code']])
Z(z[8])
Z([[7],[3,'mockCityId']])
Z([[7],[3,'_openMock']])
Z([[7],[3,'sourceId']])
Z(z[96])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-tab-container']])
Z(z[46])
Z(z[70])
Z(z[8])
Z(z[116])
Z([[7],[3,'rows']])
Z([[7],[3,'searchStartKey']])
Z([[7],[3,'start']])
Z([[7],[3,'styles']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-separate-city-container']])
Z(z[8])
Z([[7],[3,'previewId']])
Z(z[24])
Z([[7],[3,'useLoading']])
Z([[7],[3,'useReal']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-user-portrait-container']])
Z(z[8])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-grid-container']])
Z(z[8])
Z([[7],[3,'talign']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-background']])
Z(z[45])
Z([[7],[3,'bgImg']])
Z([[7],[3,'gradient']])
Z(z[70])
Z([3,'heightFix'])
Z([[7],[3,'isMinHeight']])
Z([[7],[3,'isRadius']])
Z([[7],[3,'minHeight']])
Z([[7],[3,'radius']])
Z(z[96])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-business-floor-food']])
Z([[7],[3,'buType']])
Z(z[124])
Z([[7],[3,'floorList']])
Z(z[8])
Z([[7],[3,'moreIcon']])
Z([[7],[3,'promotionSource']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-group-fission']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-group-fission-record']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-fission-activity-rule']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-v3-join-long-press']])
Z([[7],[3,'backupCityId']])
Z(z[37])
Z(z[38])
Z([[7],[3,'cityLinks']])
Z(z[39])
Z(z[40])
Z(z[8])
Z([[7],[3,'mockCity']])
Z(z[43])
Z([[7],[3,'useMockCity']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-dacu-tejia']])
Z(z[122])
Z(z[123])
Z([[7],[3,'background']])
Z([3,'eventTracking'])
Z([[7],[3,'headImg']])
Z(z[8])
Z([[7],[3,'maxLength']])
Z([[7],[3,'tabId']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-longpress-image']])
Z(z[69])
Z(z[70])
Z(z[73])
Z(z[8])
Z([[7],[3,'preview']])
Z(z[76])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-rich-text']])
Z(z[69])
Z([[7],[3,'bdColor']])
Z([[7],[3,'bdRadius']])
Z([[7],[3,'bdWidth']])
Z(z[45])
Z([[7],[3,'editorHTML']])
Z([[7],[3,'innerPadding']])
Z(z[8])
Z([[7],[3,'level']])
Z([[7],[3,'outerMargin']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-button']])
Z(z[8])
Z([[7],[3,'layout']])
Z([[7],[3,'link']])
Z(z[279])
Z([[7],[3,'padding']])
Z(z[198])
Z([[7],[3,'text']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-game-create-cipher']])
Z([[7],[3,'appCardImage']])
Z([[7],[3,'appCardTitle']])
Z([[7],[3,'detail']])
Z([[7],[3,'gameAppid']])
Z([[7],[3,'gameUrl']])
Z([[7],[3,'isShow']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-game-copy-text']])
Z([[7],[3,'btnOptions']])
Z([[7],[3,'btnVisible']])
Z([[7],[3,'copyFailText']])
Z([[7],[3,'copySuccessText']])
Z([[7],[3,'defaultText']])
Z(z[119])
Z(z[8])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-game-background']])
Z([[7],[3,'backgroundImage']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-daily-earn-coin-browse-task']])
Z(z[8])
Z([[7],[3,'marginTop']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-auto-jump']])
Z(z[8])
Z([[7],[3,'path']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-join-long-press']])
Z([[7],[3,'bgImageWithGuide']])
Z(z[38])
Z(z[242])
Z([[7],[3,'id']])
Z(z[8])
Z(z[246])
Z(z[248])
Z([[2,'||'],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-container-child']],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-container-child']]])
Z(z[69])
Z(z[252])
Z([[7],[3,'color']])
Z(z[70])
Z(z[71])
Z([[7],[3,'ifLocalConfig']])
Z(z[8])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'margin']])
Z(z[281])
Z([[7],[3,'repeat']])
Z([[7],[3,'setWidth']])
Z(z[96])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-nine-box-lottery']])
Z(z[215])
Z([[7],[3,'bizType']])
Z([[7],[3,'boxArray']])
Z([[7],[3,'containPadding']])
Z([[7],[3,'coverColor']])
Z([[7],[3,'coverShow']])
Z([[7],[3,'descMaxWidth']])
Z([[7],[3,'disabledPointImg']])
Z([[7],[3,'finalPointImg']])
Z(z[8])
Z([[7],[3,'leaveLotteryBtnImg']])
Z([[7],[3,'lotteryAllLastTime']])
Z([[7],[3,'lotteryEvent']])
Z([[7],[3,'lotteryID']])
Z([[7],[3,'lotteySingleLastTime']])
Z([[7],[3,'pointImg']])
Z([[7],[3,'privateMode']])
Z([[7],[3,'prizeNames']])
Z([[7],[3,'rotateDeg']])
Z([[7],[3,'scenesType']])
Z([[7],[3,'tmplIdsArr']])
Z([[7],[3,'turnTableImg']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-direct-lottery']])
Z([[7],[3,'closeModalEvent']])
Z(z[8])
Z(z[347])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-drawing-times']])
Z([[7],[3,'additional']])
Z([[7],[3,'drawText']])
Z(z[314])
Z(z[8])
Z([[7],[3,'none']])
Z(z[314])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-float-container']])
Z([[7],[3,'autoclosebutton']])
Z([[7],[3,'autocloseconfig']])
Z([[7],[3,'bfb']])
Z([[7],[3,'closebutton']])
Z([[7],[3,'closeconfig']])
Z(z[70])
Z(z[8])
Z(z[93])
Z(z[94])
Z(z[116])
Z(z[96])
Z(z[118])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-text']])
Z(z[69])
Z(z[8])
Z(z[278])
Z(z[279])
Z(z[279])
Z(z[198])
Z(z[283])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-image-enhance']])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[71])
Z(z[73])
Z([[7],[3,'imgStyle']])
Z(z[8])
Z([[7],[3,'lazy']])
Z([[7],[3,'oversea']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-pop-window']])
Z([[7],[3,'auto']])
Z([[7],[3,'$uuid']])
Z([[7],[3,'contentCloseAniClass']])
Z([[7],[3,'contentOpenAniClass']])
Z([[7],[3,'customWidthValue']])
Z(z[70])
Z([[7],[3,'hidePopupByModal']])
Z(z[8])
Z([[7],[3,'modalCloseAniClass']])
Z([[7],[3,'modalOpenAniClass']])
Z([[7],[3,'newType']])
Z([[7],[3,'openFrequency']])
Z([[7],[3,'openTimes']])
Z([[7],[3,'scroll']])
Z([[7],[3,'showCloseBtn']])
Z([[7],[3,'time']])
Z([[7],[3,'type']])
Z(z[118])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-pop-window']])
Z(z[400])
Z(z[401])
Z(z[402])
Z(z[403])
Z(z[404])
Z(z[70])
Z(z[406])
Z(z[8])
Z(z[408])
Z(z[409])
Z(z[410])
Z(z[411])
Z(z[412])
Z(z[413])
Z(z[414])
Z(z[415])
Z(z[416])
Z(z[118])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-bottom-navigation']])
Z(z[70])
Z(z[8])
Z([[7],[3,'list']])
Z(z[96])
Z(z[54])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-save-image']])
Z(z[73])
Z(z[8])
Z([[7],[3,'saveButtonHeight']])
Z([[7],[3,'saveButtonImage']])
Z([[7],[3,'saveButtonTop']])
Z([[7],[3,'saveButtonWidth']])
Z([[7],[3,'tipColor']])
Z([[7],[3,'tipSize']])
Z([[7],[3,'tipText']])
Z([[7],[3,'tipTop']])
Z([[2,'||'],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-dacu-redpacket-directly']],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-redpacket-directly']]])
Z(z[314])
Z([[7],[3,'aleadyButtonColor']])
Z([[7],[3,'already']])
Z([[7],[3,'alreadyLink']])
Z([[7],[3,'alreadyTaken']])
Z(z[461])
Z([[7],[3,'failTaken']])
Z(z[463])
Z([[7],[3,'failure']])
Z([[7],[3,'jumpBtn']])
Z([[7],[3,'jumpClose']])
Z(z[8])
Z([[7],[3,'maxHeight']])
Z([[7],[3,'modalBgColor']])
Z([[7],[3,'modalImage']])
Z([[7],[3,'out']])
Z([[7],[3,'outTaken']])
Z(z[473])
Z(z[263])
Z([[7],[3,'showBtn']])
Z([[7],[3,'showTotalAmount']])
Z([[7],[3,'statusTextColor']])
Z([[7],[3,'success']])
Z(z[479])
Z([[7],[3,'successShow']])
Z([[7],[3,'timeout']])
Z([[7],[3,'totalAmount']])
Z([[7],[3,'unqualified']])
Z([[7],[3,'unqualifiedTaken']])
Z([[2,'||'],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-redpacket-big']],[[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-dacu-redpacket-big']]])
Z(z[314])
Z(z[458])
Z(z[459])
Z([[7],[3,'alreadyImage']])
Z(z[460])
Z(z[461])
Z(z[461])
Z([[7],[3,'btnText']])
Z(z[463])
Z(z[463])
Z(z[465])
Z(z[73])
Z([[7],[3,'jumpBtnColor']])
Z(z[467])
Z([[7],[3,'jumpUrl']])
Z(z[8])
Z([[7],[3,'limitText']])
Z([[7],[3,'limitTime']])
Z([[7],[3,'loginoutMes']])
Z(z[469])
Z(z[470])
Z(z[471])
Z(z[472])
Z(z[473])
Z(z[473])
Z(z[476])
Z(z[477])
Z(z[478])
Z(z[479])
Z(z[479])
Z(z[481])
Z(z[482])
Z(z[483])
Z(z[484])
Z(z[485])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-multistate-redpacket-big']])
Z(z[459])
Z([[7],[3,'countProcess']])
Z([[7],[3,'countdown']])
Z([[7],[3,'display']])
Z(z[465])
Z(z[8])
Z(z[503])
Z(z[504])
Z([[7],[3,'notStart']])
Z([[7],[3,'notStartImg']])
Z(z[472])
Z([[7],[3,'outImg']])
Z([[7],[3,'over']])
Z([[7],[3,'overImg']])
Z([[7],[3,'playId']])
Z([[7],[3,'positionIndex']])
Z([[7],[3,'subscription']])
Z([[7],[3,'succeed']])
Z([[7],[3,'takeImg']])
Z([[7],[3,'takenImg']])
Z([[7],[3,'takenJump']])
Z(z[484])
Z([[7],[3,'url']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-pepper-community-qrcode-increase-traffic']])
Z(z[160])
Z(z[161])
Z(z[8])
Z(z[163])
Z(z[164])
Z(z[165])
Z(z[166])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-navigation-section']])
Z(z[175])
Z(z[309])
Z([[7],[3,'status']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-flash-sale']])
Z(z[252])
Z(z[228])
Z(z[8])
Z([[7],[3,'strategyId']])
Z([[7],[3,'supplyConfig']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-add-wechat']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-single-scolling-text']])
Z(z[252])
Z(z[321])
Z([[7],[3,'content']])
Z([[7],[3,'direction']])
Z([[7],[3,'during']])
Z([[7],[3,'fontsize']])
Z(z[70])
Z(z[71])
Z(z[73])
Z(z[8])
Z([[7],[3,'left']])
Z([[7],[3,'prizeText']])
Z([[7],[3,'remote']])
Z([[7],[3,'secret']])
Z([[7],[3,'selected']])
Z([[7],[3,'top']])
Z(z[96])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-lottery-pop-window']])
Z(z[400])
Z(z[215])
Z(z[336])
Z([[7],[3,'closeLotteryTimer']])
Z(z[401])
Z(z[337])
Z([[7],[3,'count']])
Z([[7],[3,'couponView']])
Z(z[338])
Z(z[339])
Z(z[340])
Z([[7],[3,'guideImageDuration']])
Z([[7],[3,'errorImg']])
Z([[7],[3,'errorImgTip']])
Z([[7],[3,'failImg']])
Z([[7],[3,'guideImage']])
Z([[7],[3,'guideImageWidth']])
Z([[7],[3,'guideImageHeight']])
Z([[7],[3,'imageSetting']])
Z([3,'1'])
Z(z[8])
Z([[7],[3,'leaveGuideImageBtnImg']])
Z(z[344])
Z([[7],[3,'leaveTime']])
Z([[7],[3,'limitTimer']])
Z(z[347])
Z([[7],[3,'newCouponUIType']])
Z([[7],[3,'noChance']])
Z(z[411])
Z(z[412])
Z([[7],[3,'playState']])
Z(z[349])
Z([[7],[3,'prizeDescFontColor']])
Z([[7],[3,'prizeDescFontSize']])
Z([[7],[3,'prizeNameFontColor']])
Z([[7],[3,'prizeNameFontSize']])
Z(z[352])
Z(z[413])
Z([[7],[3,'shouCounponList']])
Z([[7],[3,'showModel']])
Z([[7],[3,'successImg']])
Z([[7],[3,'successImgType']])
Z(z[415])
Z(z[355])
Z(z[416])
Z(z[601])
Z(z[118])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-lottery-banner']])
Z(z[361])
Z([[7],[3,'comeTomorrowBtn']])
Z(z[362])
Z([[7],[3,'goLotteryBtn']])
Z([[7],[3,'goPrizeImg']])
Z(z[8])
Z(z[365])
Z([[7],[3,'prizeUrl']])
Z([[7],[3,'secretId']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-share-button']])
Z(z[302])
Z([[7],[3,'initY']])
Z([[7],[3,'isTabBar']])
Z(z[8])
Z([[7],[3,'rightSide']])
Z([[7],[3,'size']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-special-group-purchase']])
Z([[7],[3,'venues']])
Z(z[8])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-call-app-bg']])
Z(z[45])
Z(z[160])
Z([[7],[3,'borderRaius']])
Z([[7],[3,'btnBid']])
Z([[7],[3,'cid']])
Z([[7],[3,'gotoAppText']])
Z(z[70])
Z(z[8])
Z([3,'lch'])
Z([[7],[3,'loginText']])
Z([[7],[3,'targetPage']])
Z([[7],[3,'textBgImg']])
Z([[7],[3,'textButton']])
Z([[7],[3,'textColor']])
Z([[7],[3,'textContent']])
Z(z[96])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-icons']])
Z([[7],[3,'icons']])
Z(z[8])
Z([[7],[3,'module_bgimg']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-lottery-share-task-btn']])
Z(z[8])
Z([[7],[3,'limitShareTaskConfig']])
Z([[7],[3,'lotteryBtnText']])
Z([[7],[3,'noShareTaskBtnText']])
Z(z[642])
Z([[7],[3,'turnOnLimitShare']])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-lottery-winner-info']])
Z([[7],[3,'defaultImageUrl']])
Z(z[8])
Z(z[642])
Z([[7],[3,'winnerText']])
Z([[7],[3,'winnerTextColor']])
Z([[7],[3,'winnerTextSize']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-bottom-popup']])
Z([[7],[3,'anotherArea']])
Z([[7],[3,'autoShow']])
Z([[7],[3,'backgroundColor']])
Z([[7],[3,'borderRadius']])
Z([[7],[3,'closeBtn']])
Z(z[401])
Z(z[70])
Z([[7],[3,'isCLose']])
Z([[7],[3,'isOutermost']])
Z(z[8])
Z(z[281])
Z([[7],[3,'scrollHeight']])
Z([[7],[3,'speed']])
Z(z[76])
Z(z[54])
Z([[7],[3,'zIndexClose']])
Z(z[24])
Z([[2,'==='],[[7],[3,'_lancerName']],[1,'lancer-component-mtpt-prize-list']])
Z(z[302])
Z([[7],[3,'buttonConfig']])
Z([[7],[3,'emptyText']])
Z(z[8])
Z([[7],[3,'lotteryKey']])
Z([[7],[3,'prizeAmountColor']])
Z([[7],[3,'prizeTitleColor']])
Z([[7],[3,'sortType']])
Z(z[76])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./lancer-async/base/index.wxml'];d_[x[0]]={}
d_[x[0]]["base"]=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var b=x[0]+':base'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/base/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,6,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'attention-comp',['displayForm',7,'lancer',1,'mainAvatar',2,'mainButton',3,'mainJumpUrl',4,'mainMessage',5,'mainTitle',6,'pageCID',7,'secondAvatar',8,'secondButton',9,'secondJumpUrl',10,'secondMessage',11,'secondOpen',12,'secondTitle',13],[],e,s,gg)
_(oB,xC)
}
else if(_oz(z,21,e,s,gg)){oB.wxVkey=2
var oD=_mz(z,'carousel-container',['lancer',22,'spotStyle',1,'tree',2],[],e,s,gg)
_(oB,oD)
}
else if(_oz(z,25,e,s,gg)){oB.wxVkey=3
var fE=_mz(z,'dacu-bubbles-big',['CID',26,'bubbleCount',1,'bubbleDetail',2,'bubbleIndex',3,'bubbleRow',4,'bubbleSpeed',5,'keywords',6,'lancer',7,'paddingBottom',8,'paddingTop',9],[],e,s,gg)
_(oB,fE)
}
else if(_oz(z,36,e,s,gg)){oB.wxVkey=4
var cF=_mz(z,'deep-sea-dimension',['bgForUpperWX8',37,'bgImageWithQrcode',1,'corpId',2,'dimensionType',3,'groupCode',4,'lancer',5,'orgId',6],[],e,s,gg)
_(oB,cF)
}
else if(_oz(z,44,e,s,gg)){oB.wxVkey=5
var hG=_mz(z,'navigation-bar',['bgColor',45,'fixed',1,'fontWeight',2,'lancer',3,'leftBtnColor',4,'leftBtnPath',5,'showLeftBtn',6,'title',7,'titleColor',8,'zIndex',9],[],e,s,gg)
_(oB,hG)
}
else if(_oz(z,55,e,s,gg)){oB.wxVkey=6
var oH=_mz(z,'navigation-bar',['bgColor',56,'bgGradientColor',1,'fixed',2,'fontWeight',3,'lancer',4,'leftBtnColor',5,'leftBtnPath',6,'showLeftBtn',7,'title',8,'titleColor',9,'titleSize',10,'zIndex',11],[],e,s,gg)
_(oB,oH)
}
else if(_oz(z,68,e,s,gg)){oB.wxVkey=7
var cI=_mz(z,'lancer-image',['anchor',69,'height',1,'href',2,'hrefL',3,'image',4,'lancer',5,'supportReplace',6,'valLab',7],[],e,s,gg)
var oJ=_n('base-component')
_rz(z,oJ,'tree',77,e,s,gg)
_(cI,oJ)
_(oB,cI)
}
else if(_oz(z,78,e,s,gg)){oB.wxVkey=8
var lK=_mz(z,'lancer-image',['anchor',79,'height',1,'href',2,'hrefL',3,'image',4,'lancer',5,'lancerName',6,'supportReplace',7,'valLab',8],[],e,s,gg)
var aL=_n('base-component')
_rz(z,aL,'tree',88,e,s,gg)
_(lK,aL)
_(oB,lK)
}
else if(_oz(z,89,e,s,gg)){oB.wxVkey=9
var tM=_mz(z,'absolute-container',['absoluteContainerPoint',90,'height',1,'lancer',2,'offsetx',3,'offsety',4,'point',5,'width',6,'zIndex',7,'zSwitch',8],[],e,s,gg)
var eN=_n('base-component')
_rz(z,eN,'tree',99,e,s,gg)
_(tM,eN)
_(oB,tM)
}
else if(_oz(z,100,e,s,gg)){oB.wxVkey=10
var bO=_mz(z,'absolute-container',['absoluteContainerPoint',101,'height',1,'lancer',2,'offsetx',3,'offsety',4,'point',5,'width',6,'zIndex',7,'zSwitch',8],[],e,s,gg)
var oP=_n('base-component')
_rz(z,oP,'tree',110,e,s,gg)
_(bO,oP)
_(oB,bO)
}
else if(_oz(z,111,e,s,gg)){oB.wxVkey=11
var xQ=_mz(z,'absolute-container',['height',112,'lancer',1,'offsetx',2,'offsety',3,'point',4,'width',5,'zIndex',6,'zSwitch',7],[],e,s,gg)
var oR=_n('base-component')
_rz(z,oR,'tree',120,e,s,gg)
_(xQ,oR)
_(oB,xQ)
}
else if(_oz(z,121,e,s,gg)){oB.wxVkey=12
var fS=_mz(z,'dacu-baopin-floor',['activityId',122,'autoplay',1,'colorConfig',2,'containerStyleConfig',3,'floorConfig',4,'lancer',5,'moreConfig',6,'noDataStyle',7,'scene',8,'tabStyle',9],[],e,s,gg)
_(oB,fS)
}
else if(_oz(z,132,e,s,gg)){oB.wxVkey=13
var cT=_mz(z,'dacu-tab-feed',['activityId',133,'bgColor',1,'cardText',2,'dataProps',3,'douDiColor',4,'fixedID',5,'footerText',6,'lancer',7,'lancerName',8,'tabConfig',9,'urlExtraConfig',10],[],e,s,gg)
_(oB,cT)
}
else if(_oz(z,144,e,s,gg)){oB.wxVkey=14
var hU=_mz(z,'fixed-navigation-bar',['bgColor',145,'fixed',1,'initialLeftBtnColor',2,'initialTitleColor',3,'isCustom',4,'lancer',5,'leftBtnColor',6,'leftBtnColorGradient',7,'leftBtnPath',8,'showLeftBtn',9,'title',10,'titleColor',11,'titleColorGradient',12,'zIndex',13],[],e,s,gg)
_(oB,hU)
}
else if(_oz(z,159,e,s,gg)){oB.wxVkey=15
var oV=_mz(z,'gfe-community-qrcode-increase-traffic',['bgImage',160,'defaultQRCodeImage',1,'lancer',2,'mtWXAppSwitch',3,'qrCodeImageConfig',4,'wxAppOpenMode',5,'wxRedirectPath',6],[],e,s,gg)
_(oB,oV)
}
else if(_oz(z,167,e,s,gg)){oB.wxVkey=16
var cW=_mz(z,'offical-account-follow',['autoHideTime',168,'avatar',1,'buttonText',2,'introduction',3,'jumpPath',4,'lancer',5,'lxCategory',6,'name',7,'openId',8],[],e,s,gg)
_(oB,cW)
}
else if(_oz(z,177,e,s,gg)){oB.wxVkey=17
var oX=_mz(z,'official-share-component',['lancer',178,'oceanInfo',1,'shareInfo',2],[],e,s,gg)
_(oB,oX)
}
else if(_oz(z,181,e,s,gg)){oB.wxVkey=18
var lY=_mz(z,'h5-game-subscribe',['lancer',182,'subscribe',1],[],e,s,gg)
_(oB,lY)
}
else if(_oz(z,184,e,s,gg)){oB.wxVkey=19
var aZ=_mz(z,'deep-sea-source-code',['lancer',185,'mockCityId',1,'openMock',2,'sourceId',3,'width',4],[],e,s,gg)
_(oB,aZ)
}
else if(_oz(z,190,e,s,gg)){oB.wxVkey=20
var t1=_mz(z,'tab-container',['fixed',191,'height',1,'lancer',2,'position',3,'rows',4,'searchStartKey',5,'start',6,'styles',7,'tree',8],[],e,s,gg)
_(oB,t1)
}
else if(_oz(z,200,e,s,gg)){oB.wxVkey=21
var e2=_mz(z,'separate-city-container',['lancer',201,'previewId',1,'tree',2,'useLoading',3,'useReal',4],[],e,s,gg)
_(oB,e2)
}
else if(_oz(z,206,e,s,gg)){oB.wxVkey=22
var b3=_mz(z,'user-portrait-container',['lancer',207,'tree',1],[],e,s,gg)
_(oB,b3)
}
else if(_oz(z,209,e,s,gg)){oB.wxVkey=23
var o4=_mz(z,'grid-container',['lancer',210,'talign',1,'tree',2],[],e,s,gg)
_(oB,o4)
}
else if(_oz(z,213,e,s,gg)){oB.wxVkey=24
var x5=_mz(z,'background',['bgColor',214,'bgImg',1,'gradient',2,'height',3,'heightFix',4,'isMinHeight',5,'isRadius',6,'minHeight',7,'radius',8,'width',9],[],e,s,gg)
var o6=_n('base-component')
_rz(z,o6,'tree',224,e,s,gg)
_(x5,o6)
_(oB,x5)
}
else if(_oz(z,225,e,s,gg)){oB.wxVkey=25
var f7=_mz(z,'business-floor-food',['buType',226,'colorConfig',1,'floorList',2,'lancer',3,'moreIcon',4,'promotionSource',5],[],e,s,gg)
_(oB,f7)
}
else if(_oz(z,232,e,s,gg)){oB.wxVkey=26
var c8=_n('group-fission')
_rz(z,c8,'lancer',233,e,s,gg)
_(oB,c8)
}
else if(_oz(z,234,e,s,gg)){oB.wxVkey=27
var h9=_n('group-fission-record')
_rz(z,h9,'lancer',235,e,s,gg)
_(oB,h9)
}
else if(_oz(z,236,e,s,gg)){oB.wxVkey=28
var o0=_n('fission-activity-rule')
_rz(z,o0,'lancer',237,e,s,gg)
_(oB,o0)
}
else if(_oz(z,238,e,s,gg)){oB.wxVkey=29
var cAB=_mz(z,'v3-join-long-press',['backupCityId',239,'bgForUpperWX8',1,'bgImageWithQrcode',2,'cityLinks',3,'corpId',4,'dimensionType',5,'lancer',6,'mockCity',7,'orgId',8,'useMockCity',9],[],e,s,gg)
_(oB,cAB)
}
else if(_oz(z,249,e,s,gg)){oB.wxVkey=30
var oBB=_mz(z,'dacu-tejia',['activityId',250,'autoplay',1,'background',2,'eventTracking',3,'headImg',4,'lancer',5,'maxLength',6,'tabId',7],[],e,s,gg)
_(oB,oBB)
}
else if(_oz(z,258,e,s,gg)){oB.wxVkey=31
var lCB=_mz(z,'longpress-image',['anchor',259,'height',1,'image',2,'lancer',3,'preview',4,'val_lab',5],[],e,s,gg)
_(oB,lCB)
}
else if(_oz(z,265,e,s,gg)){oB.wxVkey=32
var aDB=_mz(z,'lancer-rich-text',['anchor',266,'bdColor',1,'bdRadius',2,'bdWidth',3,'bgColor',4,'editorHTML',5,'innerPadding',6,'lancer',7,'level',8,'outerMargin',9],[],e,s,gg)
_(oB,aDB)
}
else if(_oz(z,276,e,s,gg)){oB.wxVkey=33
var tEB=_mz(z,'lancer-button',['lancer',277,'layout',1,'link',2,'linkL',3,'padding',4,'styles',5,'text',6],[],e,s,gg)
_(oB,tEB)
}
else if(_oz(z,284,e,s,gg)){oB.wxVkey=34
var eFB=_mz(z,'game-create-cipher',['appCardImage',285,'appCardTitle',1,'detail',2,'gameAppid',3,'gameUrl',4,'isShow',5,'lancer',6],[],e,s,gg)
_(oB,eFB)
}
else if(_oz(z,292,e,s,gg)){oB.wxVkey=35
var bGB=_mz(z,'game-copy-text',['btnOptions',293,'btnVisible',1,'copyFailText',2,'copySuccessText',3,'defaultText',4,'isReadyCopy',5,'lancer',6],[],e,s,gg)
var oHB=_n('base-component')
_rz(z,oHB,'tree',300,e,s,gg)
_(bGB,oHB)
_(oB,bGB)
}
else if(_oz(z,301,e,s,gg)){oB.wxVkey=36
var xIB=_n('game-background')
_rz(z,xIB,'backgroundImage',302,e,s,gg)
var oJB=_n('base-component')
_rz(z,oJB,'tree',303,e,s,gg)
_(xIB,oJB)
_(oB,xIB)
}
else if(_oz(z,304,e,s,gg)){oB.wxVkey=37
var fKB=_mz(z,'daily-earn-coin-browse-task',['lancer',305,'marginTop',1],[],e,s,gg)
_(oB,fKB)
}
else if(_oz(z,307,e,s,gg)){oB.wxVkey=38
var cLB=_mz(z,'auto-jump',['lancer',308,'path',1],[],e,s,gg)
_(oB,cLB)
}
else if(_oz(z,310,e,s,gg)){oB.wxVkey=39
var hMB=_mz(z,'join-long-press',['bgImageWithGuide',311,'bgImageWithQrcode',1,'cityLinks',2,'id',3,'lancer',4,'mockCity',5,'useMockCity',6],[],e,s,gg)
_(oB,hMB)
}
else if(_oz(z,318,e,s,gg)){oB.wxVkey=40
var oNB=_mz(z,'container-child',['anchor',319,'background',1,'color',2,'height',3,'href',4,'ifLocalConfig',5,'lancer',6,'lazyLoad',7,'margin',8,'padding',9,'repeat',10,'setWidth',11,'width',12],[],e,s,gg)
var cOB=_n('base-component')
_rz(z,cOB,'tree',332,e,s,gg)
_(oNB,cOB)
_(oB,oNB)
}
else if(_oz(z,333,e,s,gg)){oB.wxVkey=41
var oPB=_mz(z,'nine-box-lottery',['bgImg',334,'bizType',1,'boxArray',2,'containPadding',3,'coverColor',4,'coverShow',5,'descMaxWidth',6,'disabledPointImg',7,'finalPointImg',8,'lancer',9,'leaveLotteryBtnImg',10,'lotteryAllLastTime',11,'lotteryEvent',12,'lotteryID',13,'lotteySingleLastTime',14,'pointImg',15,'privateMode',16,'prizeNames',17,'rotateDeg',18,'scenesType',19,'tmplIdsArr',20,'turnTableImg',21],[],e,s,gg)
_(oB,oPB)
}
else if(_oz(z,356,e,s,gg)){oB.wxVkey=42
var lQB=_mz(z,'mtpt-dircet-lottery',['closeModalEvent',357,'lancer',1,'lotteryID',2],[],e,s,gg)
_(oB,lQB)
}
else if(_oz(z,360,e,s,gg)){oB.wxVkey=43
var aRB=_mz(z,'drawing-times',['additional',361,'drawText',1,'id',2,'lancer',3,'none',4,'secretId',5],[],e,s,gg)
_(oB,aRB)
}
else if(_oz(z,367,e,s,gg)){oB.wxVkey=44
var tSB=_mz(z,'float-container',['autoclosebutton',368,'autocloseconfig',1,'bfb',2,'closebutton',3,'closeconfig',4,'height',5,'lancer',6,'offsetx',7,'offsety',8,'position',9,'width',10,'zindex',11],[],e,s,gg)
var eTB=_n('base-component')
_rz(z,eTB,'tree',380,e,s,gg)
_(tSB,eTB)
_(oB,tSB)
}
else if(_oz(z,381,e,s,gg)){oB.wxVkey=45
var bUB=_mz(z,'lancer-text',['anchor',382,'lancer',1,'layout',2,'link',3,'linkL',4,'styles',5,'text',6],[],e,s,gg)
_(oB,bUB)
}
else if(_oz(z,389,e,s,gg)){oB.wxVkey=46
var oVB=_mz(z,'image-enhance',['anchor',390,'height',1,'href',2,'hrefL',3,'image',4,'imgStyle',5,'lancer',6,'lazy',7,'oversea',8],[],e,s,gg)
_(oB,oVB)
}
else if(_oz(z,399,e,s,gg)){oB.wxVkey=47
var xWB=_mz(z,'pop-window',['auto',400,'compUuid',1,'contentCloseAniClass',2,'contentOpenAniClass',3,'customWidthValue',4,'height',5,'hidePopupByModal',6,'lancer',7,'modalCloseAniClass',8,'modalOpenAniClass',9,'newType',10,'openFrequency',11,'openTimes',12,'scroll',13,'showCloseBtn',14,'time',15,'type',16,'zindex',17],[],e,s,gg)
var oXB=_n('base-component')
_rz(z,oXB,'tree',418,e,s,gg)
_(xWB,oXB)
_(oB,xWB)
}
else if(_oz(z,419,e,s,gg)){oB.wxVkey=48
var fYB=_mz(z,'pop-window',['auto',420,'compUuid',1,'contentCloseAniClass',2,'contentOpenAniClass',3,'customWidthValue',4,'height',5,'hidePopupByModal',6,'lancer',7,'modalCloseAniClass',8,'modalOpenAniClass',9,'newType',10,'openFrequency',11,'openTimes',12,'scroll',13,'showCloseBtn',14,'time',15,'type',16,'zindex',17],[],e,s,gg)
var cZB=_n('base-component')
_rz(z,cZB,'tree',438,e,s,gg)
_(fYB,cZB)
_(oB,fYB)
}
else if(_oz(z,439,e,s,gg)){oB.wxVkey=49
var h1B=_mz(z,'bottom-navigation',['height',440,'lancer',1,'list',2,'width',3,'zIndex',4],[],e,s,gg)
_(oB,h1B)
}
else if(_oz(z,445,e,s,gg)){oB.wxVkey=50
var o2B=_mz(z,'save-image',['image',446,'lancer',1,'saveButtonHeight',2,'saveButtonImage',3,'saveButtonTop',4,'saveButtonWidth',5,'tipColor',6,'tipSize',7,'tipText',8,'tipTop',9],[],e,s,gg)
_(oB,o2B)
}
else if(_oz(z,456,e,s,gg)){oB.wxVkey=51
var c3B=_mz(z,'dacu-redpacket-directly',['_id',457,'aleadyButtonColor',1,'already',2,'alreadyLink',3,'alreadyTaken',4,'alreadyTakenL',5,'failTaken',6,'failTakenL',7,'failure',8,'jumpBtn',9,'jumpClose',10,'lancer',11,'maxHeight',12,'modalBgColor',13,'modalImage',14,'out',15,'outTaken',16,'outTakenL',17,'preview',18,'showBtn',19,'showTotalAmount',20,'statusTextColor',21,'success',22,'successL',23,'successShow',24,'timeout',25,'totalAmount',26,'unqualified',27,'unqualifiedTaken',28],[],e,s,gg)
_(oB,c3B)
}
else if(_oz(z,486,e,s,gg)){oB.wxVkey=52
var o4B=_mz(z,'redpacket-big',['_id',487,'aleadyButtonColor',1,'already',2,'alreadyImage',3,'alreadyLink',4,'alreadyTaken',5,'alreadyTakenL',6,'btnText',7,'failTaken',8,'failTakenL',9,'failure',10,'image',11,'jumpBtnColor',12,'jumpClose',13,'jumpUrl',14,'lancer',15,'limitText',16,'limitTime',17,'loginoutMes',18,'maxHeight',19,'modalBgColor',20,'modalImage',21,'out',22,'outTaken',23,'outTakenL',24,'showBtn',25,'showTotalAmount',26,'statusTextColor',27,'success',28,'successL',29,'successShow',30,'timeout',31,'totalAmount',32,'unqualified',33,'unqualifiedTaken',34],[],e,s,gg)
_(oB,o4B)
}
else if(_oz(z,522,e,s,gg)){oB.wxVkey=53
var l5B=_mz(z,'multistate-redpacket-big',['already',523,'countProcess',1,'countdown',2,'display',3,'failure',4,'lancer',5,'limitText',6,'limitTime',7,'notStart',8,'notStartImg',9,'out',10,'outImg',11,'over',12,'overImg',13,'playId',14,'positionIndex',15,'subscription',16,'succeed',17,'takeImg',18,'takenImg',19,'takenJump',20,'unqualified',21,'url',22],[],e,s,gg)
_(oB,l5B)
}
else if(_oz(z,546,e,s,gg)){oB.wxVkey=54
var a6B=_mz(z,'pepper-community-qrcode-increase-traffic',['bgImage',547,'defaultQRCodeImage',1,'lancer',2,'mtWXAppSwitch',3,'qrCodeImageConfig',4,'wxAppOpenMode',5,'wxRedirectPath',6],[],e,s,gg)
_(oB,a6B)
}
else if(_oz(z,554,e,s,gg)){oB.wxVkey=55
var t7B=_mz(z,'navigation-section',['name',555,'path',1,'status',2],[],e,s,gg)
_(oB,t7B)
}
else if(_oz(z,558,e,s,gg)){oB.wxVkey=56
var e8B=_mz(z,'flash-sale',['background',559,'floorList',1,'lancer',2,'strategyId',3,'supplyConfig',4],[],e,s,gg)
_(oB,e8B)
}
else if(_oz(z,564,e,s,gg)){oB.wxVkey=57
var b9B=_n('add-wechat')
_rz(z,b9B,'lancer',565,e,s,gg)
_(oB,b9B)
}
else if(_oz(z,566,e,s,gg)){oB.wxVkey=58
var o0B=_mz(z,'mtpt-single-scolling-text',['background',567,'color',1,'content',2,'direction',3,'during',4,'fontsize',5,'height',6,'href',7,'image',8,'lancer',9,'left',10,'prizeText',11,'remote',12,'secret',13,'selected',14,'top',15,'width',16],[],e,s,gg)
_(oB,o0B)
}
else if(_oz(z,584,e,s,gg)){oB.wxVkey=59
var xAC=_mz(z,'mtpt-lottery-pop-window',['auto',585,'bgImg',1,'boxArray',2,'closeLotteryTimer',3,'compUuid',4,'containPadding',5,'count',6,'couponView',7,'coverColor',8,'coverShow',9,'descMaxWidth',10,'duration',11,'errorImg',12,'errorImgTip',13,'failImg',14,'guideImage',15,'guideImageWidth',16,'height',17,'imageSetting',18,'infinite',19,'lancer',20,'leaveGuideImageBtnImg',21,'leaveLotteryBtnImg',22,'leaveTime',23,'limitTimer',24,'lotteryID',25,'newCouponUIType',26,'noChance',27,'openFrequency',28,'openTimes',29,'playState',30,'pointImg',31,'prizeDescFontColor',32,'prizeDescFontSize',33,'prizeNameFontColor',34,'prizeNameFontSize',35,'rotateDeg',36,'scroll',37,'shouCounponList',38,'showModel',39,'successImg',40,'successImgType',41,'time',42,'turnTableImg',43,'type',44,'width',45,'zindex',46],[],e,s,gg)
var oBC=_n('base-component')
_rz(z,oBC,'tree',632,e,s,gg)
_(xAC,oBC)
_(oB,xAC)
}
else if(_oz(z,633,e,s,gg)){oB.wxVkey=60
var fCC=_mz(z,'mtpt-lottery-banner',['additional',634,'comeTomorrowBtn',1,'drawText',2,'goLotteryBtn',3,'goPrizeImg',4,'lancer',5,'none',6,'prizeUrl',7,'secretId',8],[],e,s,gg)
_(oB,fCC)
}
else if(_oz(z,643,e,s,gg)){oB.wxVkey=61
var cDC=_mz(z,'mtpt-share-button',['backgroundImage',644,'initY',1,'isTabBar',2,'lancer',3,'rightSide',4,'size',5],[],e,s,gg)
_(oB,cDC)
}
else if(_oz(z,650,e,s,gg)){oB.wxVkey=62
var hEC=_mz(z,'special-group-purchase',['activitys',651,'lancer',1],[],e,s,gg)
_(oB,hEC)
}
else if(_oz(z,653,e,s,gg)){oB.wxVkey=63
var oFC=_mz(z,'mtpt-call-app-bg',['bgColor',654,'bgImage',1,'borderRaius',2,'btnBid',3,'cid',4,'gotoAppText',5,'height',6,'lancer',7,'lch',8,'loginText',9,'targetPage',10,'textBgImg',11,'textButton',12,'textColor',13,'textContent',14,'width',15],[],e,s,gg)
_(oB,oFC)
}
else if(_oz(z,670,e,s,gg)){oB.wxVkey=64
var cGC=_mz(z,'mtpt-dacu-icons',['icons',671,'lancer',1,'module_bgimg',2],[],e,s,gg)
_(oB,cGC)
}
else if(_oz(z,674,e,s,gg)){oB.wxVkey=65
var oHC=_mz(z,'lottery-share-task-btn',['lancer',675,'limitShareTaskConfig',1,'lotteryBtnText',2,'noShareTaskBtnText',3,'secretId',4,'turnOnLimitShare',5],[],e,s,gg)
_(oB,oHC)
}
else if(_oz(z,681,e,s,gg)){oB.wxVkey=66
var lIC=_mz(z,'lottery-winner-info',['defaultImageUrl',682,'lancer',1,'secretId',2,'winnerText',3,'winnerTextColor',4,'winnerTextSize',5],[],e,s,gg)
var aJC=_n('base-component')
_rz(z,aJC,'tree',688,e,s,gg)
_(lIC,aJC)
_(oB,lIC)
}
else if(_oz(z,689,e,s,gg)){oB.wxVkey=67
var tKC=_mz(z,'mtpt-buttom-popup',['anotherArea',690,'autoShow',1,'backgroundColor',2,'borderRadius',3,'closeBtn',4,'compUuid',5,'height',6,'isCLose',7,'isOutermost',8,'lancer',9,'padding',10,'scrollHeight',11,'speed',12,'val_lab',13,'zIndex',14,'zIndexClose',15],[],e,s,gg)
var eLC=_n('base-component')
_rz(z,eLC,'tree',706,e,s,gg)
_(tKC,eLC)
_(oB,tKC)
}
else if(_oz(z,707,e,s,gg)){oB.wxVkey=68
var bMC=_mz(z,'mtpt-price-list',['backgroundImage',708,'buttonConfig',1,'emptyText',2,'lancer',3,'lotteryKey',4,'prizeAmountColor',5,'prizeTitleColor',6,'sortType',7,'val_lab',8],[],e,s,gg)
_(oB,bMC)
}
oB.wxXCkey=1
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,4,hG,cF,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,3,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,122)
return oH
}
oD.wxXCkey=2
_2z(z,1,fE,e,s,gg,oD,'item','index','index')
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/base/index.wxml'] = [$gwx14_XC_0, './lancer-async/base/index.wxml'];else __wxAppCode__['lancer-async/base/index.wxml'] = $gwx14_XC_0( './lancer-async/base/index.wxml' );
	;__wxRoute = "lancer-async/base/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/base/index.js";define("lancer-async/base/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0},properties:{tree:Object},data:{newTree:[],compVisible:!1},attached:function(){this.init()},detached:function(){},methods:{init:function(){var t=this.data.tree;if(t&&t.length>0){var e=t.map((function(t){var e=t||{},i=e.name,n=e.slots,o=e.props,r=(n&&n[0]||{}).children;return{name:i,props:o,children:void 0===r?[]:r}}));this.setData({newTree:e,compVisible:!0})}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/base/index.js'});require("lancer-async/base/index.js");$gwx14_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
function gz$gwx14_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_1=true;
var x=['./lancer-async/components/absolute-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_1_1()
var bO=_n('slot')
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/absolute-container/index.wxml'] = [$gwx14_XC_1, './lancer-async/components/absolute-container/index.wxml'];else __wxAppCode__['lancer-async/components/absolute-container/index.wxml'] = $gwx14_XC_1( './lancer-async/components/absolute-container/index.wxml' );
	;__wxRoute = "lancer-async/components/absolute-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/absolute-container/index.js";define("lancer-async/components/absolute-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{zIndex:Number,zSwitch:Boolean,point:String,absoluteContainerPoint:String,height:Object,width:Object,offsetx:Object,offsety:Object,lancer:Object},data:{compStyle:""},attached:function(){this.setStyle()},methods:{setStyle:function(){var t=this.data,e=t.point,o=t.height,c=t.width,n=t.offsetx,a=t.offsety,i=t.absoluteContainerPoint,f=function(t){var e=t.per,o=t.bfb,c=t.val,n=t.value,a=e||o?"%":"rpx";return"".concat(c||n||0).concat(a)},h="width: ".concat(f(c),";height: ").concat(f(o),";");h+="left"===e||"top-left"===e||"left"===i?"left: ".concat(f(n),";top: ").concat(f(a),";"):"right: ".concat(f(n),";bottom: ").concat(f(a),";"),this.setData({compStyle:h})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/absolute-container/index.js'});require("lancer-async/components/absolute-container/index.js");$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'food-add-wechat-con'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/c7f42f3f02ae3737148524d58cf67c32313496.png@750w_80q'])
Z([3,'width: 100%;height: auto'])
Z([3,'food-add-wechat-img'])
Z([3,'aspectFit'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./lancer-async/components/add-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var xQ=_n('view')
_rz(z,xQ,'class',0,e,s,gg)
var oR=_mz(z,'image',['mode',1,'src',1,'style',2],[],e,s,gg)
_(xQ,oR)
var fS=_mz(z,'image',['showMenuByLongpress',-1,'class',4,'mode',1,'src',2],[],e,s,gg)
_(xQ,fS)
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/add-wechat/index.wxml'] = [$gwx14_XC_2, './lancer-async/components/add-wechat/index.wxml'];else __wxAppCode__['lancer-async/components/add-wechat/index.wxml'] = $gwx14_XC_2( './lancer-async/components/add-wechat/index.wxml' );
	;__wxRoute = "lancer-async/components/add-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/add-wechat/index.js";define("lancer-async/components/add-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/utils.js"),o=getApp();Component({data:{url:"",poiName:""},attached:function(){this.getWorkWxinInfo()},methods:{getPoiId:function(){var e=getCurrentPages(),t=e[e.length-1]||{};return t&&t.options&&t.options.poiId||""},msgReport:function(e){var t=e.content,r=e.sec_category,n=e.level,a=void 0===n?"info":n;o.owl&&o.owl.error&&o.owl.error.pushError({sec_category:r,content:t,category:"jsError",level:a},!0)},getWorkWxinInfo:function(){var o=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=o.getPoiId()){e.next=4;break}return o.msgReport({content:"",sec_category:"当前页面未获取到poiid",level:"warn"}),e.abrupt("return");case 4:r.wx.request({url:"".concat("https://apimeishi.meituan.com","/user/acquisition/workweixin/qrcode/query"),data:{poiId:n},success:function(e){e&&e.data&&0==e.data.code?o.setData({poiName:e.data.poiName,url:e.data.url}):o.msgReport({content:JSON.stringify(e),sec_category:"到餐获取企业微信二维码出错"})},fail:function(e){o.msgReport({content:JSON.stringify(e),sec_category:"到餐获取企业微信二维码接口出错",level:"warn"})}});case 5:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/add-wechat/index.js'});require("lancer-async/components/add-wechat/index.js");$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'displayForm']],[1,2]])
Z([3,'clickAgree'])
Z([3,'page-root-side'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,0]],[1,' display: none'],[1,'']])
Z([3,'avatar-side'])
Z([[7],[3,'realAvatar']])
Z([3,'add-icon-side'])
Z([3,'https://s3plus.meituan.net/v1/mss_de6928b9387d43f0b5da79507447e8f2/suggest-biz-static/fifty-percent-sale/add-icon-act.gif'])
Z([[2,'==='],[[7],[3,'displayForm']],[1,0]])
Z([3,'avatar'])
Z(z[5])
Z([[2,'==='],[[7],[3,'displayForm']],[1,1]])
Z(z[1])
Z([3,'join-title-all'])
Z([3,'more-rules-icon'])
Z([3,'https://p0.meituan.net/travelcube/e07111b5ff84accbe977d20b6aa38adb1077.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./lancer-async/components/attention-comp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var cW=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oV,cW)
var oX=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oV,oX)
_(hU,oV)
}
else if(_oz(z,8,e,s,gg)){hU.wxVkey=2
var lY=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(hU,lY)
}
else if(_oz(z,11,e,s,gg)){hU.wxVkey=3
var aZ=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var t1=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(aZ,t1)
_(hU,aZ)
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
hU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/attention-comp/index.wxml'] = [$gwx14_XC_3, './lancer-async/components/attention-comp/index.wxml'];else __wxAppCode__['lancer-async/components/attention-comp/index.wxml'] = $gwx14_XC_3( './lancer-async/components/attention-comp/index.wxml' );
	;__wxRoute = "lancer-async/components/attention-comp/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/attention-comp/index.js";define("lancer-async/components/attention-comp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{displayForm:Number,pageCID:String,mainAvatar:String,mainTitle:String,mainMessage:String,mainButton:String,mainJumpUrl:String,secondAvatar:String,secondTitle:String,secondMessage:String,secondButton:String,secondJumpUrl:String,secondOpen:Boolean,lancer:Object},data:{status:0,isFold:!1},canFold:!1,isShow:!1,ready:function(){var t=this,e=this,n=getCurrentPages(),i=n[n.length-1]||{},a=i.onShow;if(i.onShow=function(t){a.call(this,t),e.initData()},this.initData(),2===this.properties.displayForm){var r=i.onPageScroll;i.onPageScroll=function(t){r&&r.call(this,t),e.pageScroll(t)}}this.compShow=function(t){var e,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1e3;return function(){var i=arguments;e&&clearTimeout(e),e=setTimeout((function(){t(i)}),n)}}((function(){t.setData({isFold:!1}),t.canFold=!1,t.animate(".page-root-side",[{opacity:.5,translateX:t.rpxToPx(90)},{opacity:1,translateX:0}],300,(function(){t.canFold=!0}))}),2e3)},methods:{initData:(t=i(n().mark((function t(){var e,i;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.getUnionId();case 2:return e=t.sent,t.next=5,this.setStatus(e);case 5:i=t.sent,this.setData({status:i}),this.handleStatus(i);case 8:case"end":return t.stop()}}),t,this)}))),function(){return t.apply(this,arguments)}),setStatus:function(t){var e=this;return new Promise((function(n){e.getPublic("wxc72f01f43da0083b",t).then((function(i){var a=i.isOnline;if(0===a)n(1);else if(1===a){e.properties.secondOpen?e.getPublic("wxd10fb8dd3fe96380",t).then((function(t){var e=t.isOnline;0===e?n(2):1===e&&n(0)})):n(0)}}),(function(){n(1)}))}))},handleStatus:function(t){var e=this;if(0!==t){var n,i,a,r;if(1===t){var s=this.properties,o=s.mainAvatar,c=s.mainTitle,u=s.mainMessage,l=s.mainButton,d=s.mainJumpUrl;n=o,i=c,a=u,r=l,this.realJumpUrl=d}else if(2===t){var p=this.properties,h=p.secondAvatar,f=p.secondTitle,m=p.secondMessage,g=p.secondButton,v=p.secondJumpUrl;n=h,i=f,a=m,r=g,this.realJumpUrl=v}this.setData({realAvatar:n,realTitle:i,realMessage:a,realButton:r},(function(){e.isShow=!0,e.waitCanFold(),1===e.properties.displayForm?e.sendReport("MV","b_group_duqeoi60_mv"):e.sendReport("MV","b_group_o3jclyge_mv")}))}},getUnionId:function(){return new Promise((function(t,e){getApp().getWxIds?getApp().getWxIds().then((function(e){var n=e.unionId;t(n)}),(function(){e()})):t("oNQu9t9N8kNx9KIMnRxDYNn2Jhfg")}))},getPublic:function(t,e){return new Promise((function(n,i){r.request({url:"https://wxfans.meituan.com/fans/api/wechat/getFansInfoByUnionId",data:{unionId:e,wechatAppId:t},method:"GET",success:function(t){if(t.data){var e=t.data,a=e.status,r=e.data;0===a&&r?n(r):i()}else i()},fail:function(){i()}})}))},closeComp:function(){this.sendReport("MC","b_group_4b1rlygt_mc"),this.setData({status:0})},clickAgree:function(){1===this.properties.displayForm?this.sendReport("MC","b_group_duqeoi60_mc"):this.sendReport("MC","b_group_o3jclyge_mc"),r.navigateTo({url:this.realJumpUrl})},sendReport:function(t,e){var n=this.getReportParams(),i=this.properties.pageCID;switch(t){case"MV":a.default.moduleView(e,n,{cid:i});break;case"MC":a.default.moduleClick(e,n,{cid:i})}},getReportParams:function(){var t=this.data;return{id:1===t.status?"wxc72f01f43da0083b":"wxd10fb8dd3fe96380",title:t.realTitle}},rpxToPx:function(t){return t/750*r.getSystemInfoSync().windowWidth},pageScroll:function(){if(this.isShow&&this.animate){if(!this.canFold)return;this.data.isFold||this.compFold(),this.compShow()}},compFold:function(){var t=this;this.setData({isFold:!0}),this.canFold=!1,this.animate(".page-root-side",[{opacity:1,translateX:0},{opacity:.5,translateX:this.rpxToPx(90)}],300,(function(){t.canFold=!0}))},waitCanFold:function(){var t=this;2===this.properties.displayForm&&setTimeout((function(){t.canFold=!0}),3e3)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/attention-comp/index.js'});require("lancer-async/components/attention-comp/index.js");$gwx14_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_4 || [];
function gz$gwx14_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_4=true;
var x=['./lancer-async/components/auto-jump/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/auto-jump/index.wxml'] = [$gwx14_XC_4, './lancer-async/components/auto-jump/index.wxml'];else __wxAppCode__['lancer-async/components/auto-jump/index.wxml'] = $gwx14_XC_4( './lancer-async/components/auto-jump/index.wxml' );
	;__wxRoute = "lancer-async/components/auto-jump/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/auto-jump/index.js";define("lancer-async/components/auto-jump/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{path:{type:String},lancer:Object},attached:function(){e.redirectTo({url:this.data.path,success:function(e){console.log("auto-jump=>success",e)},fail:function(e){console.log("auto-jump=>error:",e)}})}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/auto-jump/index.js'});require("lancer-async/components/auto-jump/index.js");$gwx14_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_5 || [];
function gz$gwx14_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_5=true;
var x=['./lancer-async/components/background/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_5_1()
var o4=_n('slot')
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/background/index.wxml'] = [$gwx14_XC_5, './lancer-async/components/background/index.wxml'];else __wxAppCode__['lancer-async/components/background/index.wxml'] = $gwx14_XC_5( './lancer-async/components/background/index.wxml' );
	;__wxRoute = "lancer-async/components/background/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/background/index.js";define("lancer-async/components/background/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{width:{type:Number,value:750},heightFix:{type:Boolean,value:!1},height:{type:Number,value:1e3},isMinHeight:{type:Boolean,value:!1},minHeight:{type:Number,value:1e3},bgImg:{type:String,value:""},bgColor:{type:String,value:"#F5F5F5"},gradient:{type:String,value:""},isRadius:{type:Boolean,value:!1},radius:Object},data:{}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/background/index.js'});require("lancer-async/components/background/index.js");$gwx14_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_6 || [];
function gz$gwx14_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'navigationLink'])
Z([3,'bottom-navigation-item'])
Z([[7],[3,'index']])
Z([a,[3,'width:'],[[2,'/'],[1,100],[[6],[[7],[3,'list']],[3,'length']]],[3,'%; height: '],[[7],[3,'height']],[3,'rpx; ']])
Z([3,'heightFix'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'width: auto; height: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_6=true;
var x=['./lancer-async/components/bottom-navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_6_1()
var o6=_v()
_(r,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'style',3],[],h9,c8,gg)
var lCB=_mz(z,'image',['mode',5,'src',1,'style',2],[],h9,c8,gg)
_(oBB,lCB)
_(o0,oBB)
return o0
}
o6.wxXCkey=4
_2z(z,0,f7,e,s,gg,o6,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/bottom-navigation/index.wxml'] = [$gwx14_XC_6, './lancer-async/components/bottom-navigation/index.wxml'];else __wxAppCode__['lancer-async/components/bottom-navigation/index.wxml'] = $gwx14_XC_6( './lancer-async/components/bottom-navigation/index.wxml' );
	;__wxRoute = "lancer-async/components/bottom-navigation/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/bottom-navigation/index.js";define("lancer-async/components/bottom-navigation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),e=require("../../../utils/find-page.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r="b_group_ay2jorm7_mv",n="b_group_ay2jorm7_mc";Component({properties:{width:{type:Number,value:750},height:{type:Number,value:140},zIndex:{type:Number,value:0},list:Array,lancer:Object},ready:function(){this.reportMV()},methods:{navigationLink:function(t){var i=t.currentTarget.dataset.index,e=this.data.list[i]||{},r=e.path,n=e.navigateType,d=void 0===n?"navigateTo":n;this.reportMC(i,!0),r&&a[d]({url:r,fail:function(){a.switchTab({url:r,fail:function(){a.hideLoading(),a.hideToast(),a.showToast({title:"跳转失败",icon:"none",duration:1500})}})}})},reportMV:function(){var t=this.getCid();(this.data.list||[]).map((function(t,e){var a=t.tabId;i.lxSDK.moduleView(r,{tab_index:e,tab_id:a})}),{cid:t,category:"group"})},reportMC:function(a){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1],d=this.getCid(),o=this.data.list,s=o[a]||{},u=s.tabId;if(r){var p=(0,e.findPage)(this);i.lxSDK.setTagWithCtx(p,"group",t({},d,{bid:n,tab_id:u,tab_index:a}))}i.lxSDK.moduleClick(n,{tab_id:u,tab_index:a},{cid:d,category:"group"})},getCid:function(){if(this.cid)return this.cid;var t=this.data.lancer,i=(t&&t.getPageInfo&&t.getPageInfo()||{}).cid;return this.cid=i,this.cid}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/bottom-navigation/index.js'});require("lancer-async/components/bottom-navigation/index.js");$gwx14_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_7 || [];
function gz$gwx14_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'loadStatus']],[[6],[[7],[3,'floorInfo']],[3,'length']]])
Z([3,'floorIndex'])
Z([3,'floorItem'])
Z([[7],[3,'floorInfo']])
Z(z[1])
Z([[6],[[6],[[7],[3,'cardInfo']],[[7],[3,'floorIndex']]],[3,'length']])
Z([3,'block-fe-floor-container'])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'background-color:'],[[6],[[7],[3,'colorConfig']],[1,'globalFloorColor']]],[1,';']]])
Z([[6],[[7],[3,'floorItem']],[3,'imgUrl']])
Z([3,'handleClickBanner'])
Z([3,'content-banner'])
Z([[7],[3,'floorIndex']])
Z([3,'widthFix'])
Z(z[8])
Z([3,'cardIndex'])
Z([3,'cardItem'])
Z([[6],[[7],[3,'cardInfo']],[[7],[3,'floorIndex']]])
Z(z[14])
Z([3,'handleViewContent'])
Z([3,'content-item'])
Z([[7],[3,'cardIndex']])
Z(z[11])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'cardItem']],[3,'buId']],[1,'_']],[[7],[3,'cardIndex']]])
Z([[9],[[10],[[7],[3,'cardItem']]],[[10],[[7],[3,'colorConfig']]]])
Z([3,'card'])
Z([3,'viewMore'])
Z([3,'more-btn'])
Z(z[11])
Z([a,z[7][1],[[2,'+'],[[2,'+'],[1,'background:'],[[6],[[7],[3,'colorConfig']],[1,'moreBtnBackgroundColor']]],[1,';']]])
Z([[7],[3,'moreIcon']])
Z([3,'查看更多'])
Z(z[12])
Z(z[29])
Z([[2,'!'],[[7],[3,'loadStatus']]])
Z(z[24])
Z([3,'content-item-wrap'])
Z([3,'content-img'])
Z([3,'img'])
Z([[7],[3,'imageUrl']])
Z([[7],[3,'imageTag1']])
Z([[7],[3,'imageTag2']])
Z([[7],[3,'imgSrc']])
Z([3,'newUser'])
Z(z[41])
Z([3,'content-detail'])
Z([3,'original-cost'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'originalCost']],[[7],[3,'promotionCost']]],[[2,'<'],[[7],[3,'promotionCost']],[[7],[3,'originalCost']]]])
Z([[2,'!=='],[[7],[3,'score']],[1,'-1']])
Z([[2,'>'],[[7],[3,'deliveryTime']],[1,0]])
Z([3,'current-cost'])
Z([3,'cost-wrap'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'itemCount']],[1,1]],[[7],[3,'itemCountUnit']]])
Z([[2,'>'],[[7],[3,'itemCount']],[1,1]])
Z(z[51])
Z([[7],[3,'qiShow']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'discountTag']],[[2,'!=='],[[7],[3,'discountTag']],[[2,'-'],[1,1]]]],[[2,'==='],[[7],[3,'itemType']],[1,'ticket']]])
Z([[7],[3,'discountShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_7=true;
var x=['./lancer-async/components/business-floor-food/index.wxml'];d_[x[0]]={}
d_[x[0]]["card"]=function(e,s,r,gg){
var z=gz$gwx14_XC_7_1()
var b=x[0]+':card'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/business-floor-food/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',35,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',36,e,s,gg)
var hG=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
_(xC,hG)
var oD=_v()
_(xC,oD)
if(_oz(z,39,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,40,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,41,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(cF,oH)
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(oB,xC)
var cI=_n('view')
_rz(z,cI,'class',44,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',45,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,46,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,47,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,48,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,oJ)
var eN=_n('view')
_rz(z,eN,'class',49,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',50,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,51,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,52,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,53,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oP,cT)
if(_oz(z,54,e,s,gg)){cT.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,55,e,s,gg)){bO.wxVkey=1
var hU=_v()
_(bO,hU)
if(_oz(z,56,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
}
bO.wxXCkey=1
_(cI,eN)
_(oB,cI)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_7_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var bGB=_v()
_(tEB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
if(_oz(z,5,oJB,xIB,gg)){hMB.wxVkey=1
var oNB=_mz(z,'view',['class',6,'style',1],[],oJB,xIB,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,8,oJB,xIB,gg)){cOB.wxVkey=1
var oPB=_mz(z,'image',['bindtap',9,'class',1,'data-floor-id',2,'mode',3,'src',4],[],oJB,xIB,gg)
_(cOB,oPB)
}
var lQB=_v()
_(oNB,lQB)
var aRB=function(eTB,tSB,bUB,gg){
var xWB=_mz(z,'view',['bindtap',18,'class',1,'data-card-id',2,'data-floor-id',3,'id',4],[],eTB,tSB,gg)
var oXB=_v()
_(xWB,oXB)
var fYB=_oz(z,24,eTB,tSB,gg)
var cZB=_gd(x[0],fYB,e_,d_)
if(cZB){
var h1B=_1z(z,23,eTB,tSB,gg) || {}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[0],1,1001)
_(bUB,xWB)
return bUB
}
lQB.wxXCkey=2
_2z(z,16,aRB,oJB,xIB,gg,lQB,'cardItem','cardIndex','cardIndex')
var o2B=_mz(z,'view',['bindtap',25,'class',1,'data-floor-id',2,'style',3],[],oJB,xIB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,29,oJB,xIB,gg)){c3B.wxVkey=1
var o4B=_mz(z,'image',['alt',30,'mode',1,'src',2],[],oJB,xIB,gg)
_(c3B,o4B)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
_(oNB,o2B)
cOB.wxXCkey=1
cOB.wxXCkey=3
_(hMB,oNB)
}
hMB.wxXCkey=1
hMB.wxXCkey=3
return fKB
}
bGB.wxXCkey=4
_2z(z,3,oHB,e,s,gg,bGB,'floorItem','floorIndex','floorIndex')
}
var eFB=_v()
_(r,eFB)
if(_oz(z,33,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
tEB.wxXCkey=3
eFB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/business-floor-food/index.wxml'] = [$gwx14_XC_7, './lancer-async/components/business-floor-food/index.wxml'];else __wxAppCode__['lancer-async/components/business-floor-food/index.wxml'] = $gwx14_XC_7( './lancer-async/components/business-floor-food/index.wxml' );
	;__wxRoute = "lancer-async/components/business-floor-food/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/business-floor-food/index.js";define("lancer-async/components/business-floor-food/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),o=require("../../utils/utils.js"),n=o.getLatAndLng,s=o.getLocalCity,u=o.getCityInfo,c=o.lxReport,l=require("../../utils/url-format.js").getWxUrl,h=["buId","itemName","deliveryTime","itemCount","itemCountUnit","discountTag","itemType"];Component({properties:{buType:{type:String,value:"food"},floorList:Array,colorConfig:Object,moreIcon:String,promotionSource:String,lancer:Object},data:{floorInfo:[],cardInfo:[],loadStatus:!1},lifetimes:{attached:function(){var t=this;this.pureData={paramObj:{biz:this.data.buType,userId:-1,cityId:1,lat:void 0,lng:void 0,uuid:"",token:"",clientType:"",clientVersion:"",wifis:[],limit:20,offset:0,locationCityId:1,modelList:[]},originItem:[],floorInfo:[],cardInfo:[],showStatusList:[]},this.lxParams={cid:""};var e=this.data.lancer;this.scroll=!1,this.listenPageScroll=function(){t.scroll=!0,e&&e.event&&e.event.off("PAGE_SCROLL",t.listenPageScroll)},e&&e.event&&e.event.on("PAGE_SCROLL",this.listenPageScroll)},ready:function(){var t=this;return i(a().mark((function e(){var i,r,o,s,u,c,l,h,d;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=getApp(),t.pureData.paramObj.clientVersion=i.version,e.next=4,t.getVisitCityId();case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0=1;case 7:return t.pureData.paramObj.cityId=e.t0,t.getUser(),r=t.data.lancer.getPageInfo()||{},o=r.cid,t.lxParams.cid=o,e.next=13,n();case 13:if(e.t1=e.sent,e.t1){e.next=16;break}e.t1={};case 16:return s=e.t1,u=s.lat,c=void 0===u?0:u,l=s.lng,h=void 0===l?0:l,t.pureData.paramObj.lat=c,t.pureData.paramObj.lng=h,e.next=25,t.getPositionCityId();case 25:if(e.t2=e.sent,e.t2){e.next=28;break}e.t2=1;case 28:return d=e.t2,t.pureData.paramObj.locationCityId=d,e.next=32,t.getList();case 32:case"end":return e.stop()}}),e)})))()},detached:function(){this.titleObserver&&this.titleObserver.disconnect(),this.btnObserver&&this.btnObserver.disconnect(),this.cardObserver&&this.cardObserver.disconnect();var t=this.data.lancer;t&&t.event&&t.event.off("PAGE_SCROLL",this.listenPageScroll)}},methods:{getUser:function(){var t=getApp(),e=t&&t.globalData||{},a=e.userId,i=e.token,r=e.uuid;this.pureData.paramObj.userId=a>0?Number(a):-1,this.pureData.paramObj.token=a>0?i:"",this.pureData.paramObj.uuid=r&&0!==r?r:""},getList:function(){var t=this,a=this.data.buType,i=this.data.promotionSource,o=[];this.data.floorList&&this.data.floorList.length&&this.data.floorList.forEach((function(t){o.push({promotionId:t.promotionId?t.promotionId:"",dataSheetIds:t.dataSheetIds?t.dataSheetIds:""})})),this.pureData.paramObj.clientType="weixinApp",this.pureData.paramObj=e(e({},this.pureData.paramObj),{},{modelList:o,biz:a,promotionSource:i}),r.request({url:"".concat("https://cube.meituan.com","/ipromotion/cube/toc/summary/buVenueOfWaiMai"),data:this.pureData.paramObj,method:"POST",success:function(e){if(e&&200===e.statusCode&&e.data&&e.data.data){var a=e.data.data;a.modelList&&a.modelList.length&&a.modelList.forEach((function(e,a){t.pureData.originItem.push(e),t.pureData.floorInfo.push({imgUrl:t.data.floorList[a]?t.data.floorList[a].imgUrl:"",moreBtnHiddenStatus:!0,buId:void 0})})),t.initShowStatus(),t.initFloorInfo()}else console.log("====error, post 未返回数据"),t.setData({loadStatus:!0})},fail:function(e){console.log("====error, post 出错，",e),t.setData({loadStatus:!0})}})},initFloorInfo:function(){var t=this,e=this.pureData.floorInfo.length,a=0,i=[];for(a=0;a<e;a++){this.pureData.originItem[a].length||console.log("第".concat(a,"楼层数据有问题，原因：未返回数据，或者返回数据是前端过滤后的数据"));var r=this.computeCardInfo(a,!0);i.push(r),this.pureData.showStatusList[a].cardShowStatusList=new Array(r.length).fill(!1),this.pureData.showStatusList[a].cardShowTypeList=new Array(r.length).fill(0);var o=!0;(this.pureData.originItem[a].length>7&&r.length<this.pureData.originItem[a].length||this.data.floorList[a]&&this.data.floorList[a].hrefUrl)&&(o=!1),this.pureData.floorInfo[a].moreBtnHiddenStatus=o}this.pureData.cardInfo=i,this.setData({loadStatus:!0,floorInfo:this.pureData.floorInfo,cardInfo:this.pureData.cardInfo},(function(){t.listenCard()}))},computeCardInfo:function(t,a){var i=this,r=this.floorTruncation(t,a),o=r.map((function(t){return i.pickOriginAttr(t)})),n=this.computeNewAttr(t,r.length),s=[];return o.map((function(t,a){return s.push(e(e({},t),n[a]))})),s},updateCardInfo:function(e,a){var i,r,o=this,n=this.computeCardInfo(e,a);this.pureData.cardInfo[e]=n;var s=!0;this.data.floorList[e]&&this.data.floorList[e].hrefUrl&&(s=!1),this.pureData.floorInfo[e].moreBtnHiddenStatus=s;var u=this.pureData.showStatusList[e].cardShowStatusList.length,c=n.length-u;(i=this.pureData.showStatusList[e].cardShowStatusList).push.apply(i,t(new Array(c).fill(!1))),(r=this.pureData.showStatusList[e].cardShowTypeList).push.apply(r,t(new Array(c).fill(1))),this.setData({floorInfo:this.pureData.floorInfo,cardInfo:this.pureData.cardInfo},(function(){o.listenCard()}))},initShowStatus:function(){for(var t=[],e=0;e<this.pureData.floorInfo.length;e++)t.push({titleShowStatus:!1,moreBtnShowStatus:!1,whetherJump:!0,cardShowStatusList:[],cardShowTypeList:[]});this.pureData.showStatusList=t},pickOriginAttr:function(t){return h.reduce((function(e,a){return a in t&&(e[a]=t[a]),e}),{})},floorTruncation:function(t,e){var a=[],i=this.pureData.originItem[t];return e?4===i.length?a=i.slice(0,3):7===i.length?a=i.slice(0,6):i.length>7?(a=i.slice(0,6),this.pureData.showStatusList[t].whetherJump=!1):a=-1!==[3,5,6].indexOf(i.length)?i:[]:(-1!==[8,9,11,12].indexOf(i.length)?a=i:10===i.length?a=i.slice(0,9):i.length>12&&(a=i.slice(0,12)),this.pureData.showStatusList[t].whetherJump=!0),a},computeNewAttr:function(t,e){for(var a=this.pureData.originItem[t]||{},i=[],r=0;r<e;r++){var o=a[r]||{};i.push({index:r,imageUrl:this.formatImageUrl(o.imageUrl),imageTag1:this.getImageTag1(t,r),imageTag2:this.getImageTag2(o.saleCount,o.saleCountUnit),imgSrc:this.getImgSrc(o.marketTag),subTitle:this.getSubTitle(o.itemType,o.itemDesc,o.biz,o.recommendReasons,o.merchantName),distance:this.hToKm(o.distance),originalCost:o.counterPrice,promotionCost:o.promotionPrice,qiShow:this.isQiShow(o.biz,o.itemType,o.marketTag),discountShow:this.isDiscountShow(o.discountTag,o.itemCount,o.itemType,o.biz),discountText:this.getDiscountText(o.discountTag,o.itemType),score:this.formatScore(o.score)})}return i},getImageTag1:function(t,a){var i,r=this.pureData.originItem[t][a]||{},o=r.distance,n=r.itemBiz,s=r.deliveryTime;return o>2e5&&(r.distance=0,this.pureData.originItem[t][a]=e(e({},this.pureData.originItem[t][a]),r)),1===n?-1===(i=s)||!i||i>300||i<0?0:"".concat(i,"分钟送达"):2===n?-1===(i=o)||!i||i<0?0:i>=1e3?"".concat(this.roundFun(i/1e3,1),"km"):"".concat(i,"m"):void 0},getImageTag2:function(t,e){return t?this.calSellCountText(t,e):""},formatScore:function(t){return t&&t>0?t.toFixed(1):"-1"},isQiShow:function(t,e,a){return"zhusu"===t&&"ticket"!==e||a&&-1!==a.indexOf("拼团抢购")},isDiscountShow:function(t,e,a,i){return t&&t.split(/[,，]/g)[0].length<=4&&e<2||"ticket"===a&&"zhusu"!==i},getDiscountText:function(t,e){return t&&"string"==typeof t||"ticket"!==e?(t=(t=t||"").indexOf("元")?t.split("元")[0]:t).split(/[,，]/g)[0]:"超值专享"},getSubTitle:function(t,e,a,i,r){return"ticket"===t?e:"zhusu"===a?i:r},getImgSrc:function(t){return t&&-1!==t.indexOf("拼团抢购")?"https://p0.meituan.net/travelcube/d6ff51e780d7ade80f6de4bc4e75d3fc11734.png":t&&-1!==t.indexOf("新人专享")?"https://p0.meituan.net/travelcube/dd56028e060d19d1d4ce56fecd8ff6a911431.png":""},formatImageUrl:function(t){var e=t||"";return-1!==(e=e.replace("http://","https://")).indexOf(".png")?e=e.split(".png")[0]+".png":-1!==e.indexOf(".jpg")?e=e.split(".jpg")[0]+".jpg":-1!==e.indexOf(".jpeg")&&(e=e.split(".jpeg")[0]+".jpeg"),"".concat(e,"@232w_178h_80q_2e_1c")},viewMore:function(t){var e=(t.currentTarget.dataset||{}).floorId,a=this.data.floorList[e]&&this.data.floorList[e].promotionId||"",i={label_name:a="外卖交易楼层组件_".concat(a)};if(this.pureData.showStatusList[e].whetherJump){this.report("moduleClick",i,"b_group_bv5j6il6_mc",!0);var o=this.data.floorList[e]&&this.data.floorList[e].hrefUrl||"";o&&(o=l("SPU_WAIMAI",o),r.navigateTo({url:o,fail:function(t){console.log("页面跳转失败, ",t)}}))}else this.report("moduleClick",i,"b_group_bv5j6il6_mc"),this.updateCardInfo(e,!1)},handleClickBanner:function(t){var e=(t.target.dataset||{}).floorId,a=this.data.floorList[e]&&this.data.floorList[e].hrefUrl||"";a&&(a=l("SPU_WAIMAI",a),r.navigateTo({url:a,fail:function(t){console.log("页面跳转失败, ",t)}}))},listenCard:function(){var t=this;this.cardObserver&&this.cardObserver.disconnect(),this.cardObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.cardObserver.observe(".content-item",(function(e){if(e&&e.intersectionRatio>0){var a=e.dataset||{},i=a.floorId,r=a.cardId;if(t.pureData.showStatusList[i]&&!t.pureData.showStatusList[i].cardShowStatusList[r]){var o=t.pureData.originItem[i]&&t.pureData.originItem[i][r]||{},n=t.pureData.showStatusList[i].cardShowTypeList[r];0===n&&t.scroll&&(n=1,t.pureData.showStatusList[i].cardShowTypeList[r]=n);var s=o.itemId,u=o.itemType,c=t.data.floorList[i]&&t.data.floorList[i].promotionId||"";c="外卖交易楼层组件_".concat(c);var l={bu:t.data.buType,index:i,item_id:s,item_index:r,item_type:u,label_name:c,view_type:n};t.report("moduleView",l,"b_group_c2g1jgqz_mv"),t.pureData.showStatusList[i].cardShowStatusList[r]=!0,t.isCardAllShow()&&t.cardObserver&&t.cardObserver.disconnect()}}}))},handleViewContent:function(t){var e=t.currentTarget.dataset,a=e.floorId,i=e.cardId,o=this.pureData.originItem[a]&&this.pureData.originItem[a][i]||{},n=this.pureData.showStatusList[a].cardShowTypeList[i],s=o.itemId,u=o.itemType,c=o.iUrl,h=this.data.floorList[a]&&this.data.floorList[a].promotionId||"";h="外卖交易楼层组件_".concat(h);var d={bu:this.data.buType,index:a,item_id:s,item_index:i,item_type:u,label_name:h,view_type:n};this.report("moduleClick",d,"b_group_c2g1jgqz_mc",!0),c&&(c=l("SPU_WAIMAI",c),r.navigateTo({url:c,fail:function(t){console.log("页面跳转失败, ",t)}}))},calSellCountText:function(t,e){var a="";if(-1===t||t<0)return"";switch(e){case"day":a="日销量";break;case"month":a="月销量";break;case"quarter":a="季销量";break;case"halfyear":a="半年销量";break;case"year":a="年销量";break;case"history":a="总销量";break;default:a=""}return t=t>1e4?"10000+":t,"".concat(a).concat(t)},hToKm:function(t){return t<=0?"":t<1e3?t.toFixed(0)+"m":(t/1e3).toFixed(2)+"km"},roundFun:function(t,e){return Math.round(t*Math.pow(10,e))/Math.pow(10,e)},isBannerAllShow:function(){for(var t=this.pureData.showStatusList,e=t.length,a=0;a<e;a++)if(!t[a].titleShowStatus)return!1;return!0},isCardAllShow:function(){for(var t=this.pureData.showStatusList,e=t.length,a=0;a<e;a++)for(var i=t[a].cardShowStatusList,r=i.length,o=0;o<r;o++)if(!i[o])return!1;return!0},report:function(t,e,a,i){var r=this.lxParams.cid;c({type:{pageView:"PV",moduleClick:"MC",moduleView:"MV",pageDisappear:"PD"}[t],cid:r,category:"group",bid:a,valLab:e,tag:i,ctx:this})},getVisitCityId:function(){return u().then((function(t){var e=(t||{}).id;return void 0===e?1:e})).catch((function(){return 1}))},getPositionCityId:function(){return s().then((function(t){var e=(t||{}).id;return void 0===e?1:e})).catch((function(){return 1}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/business-floor-food/index.js'});require("lancer-async/components/business-floor-food/index.js");$gwx14_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_8 || [];
function gz$gwx14_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_8=true;
var x=['./lancer-async/components/button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/button/index.wxml'] = [$gwx14_XC_8, './lancer-async/components/button/index.wxml'];else __wxAppCode__['lancer-async/components/button/index.wxml'] = $gwx14_XC_8( './lancer-async/components/button/index.wxml' );
	;__wxRoute = "lancer-async/components/button/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/button/index.js";define("lancer-async/components/button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../utils/utils.js");Component({properties:{selected:{type:Boolean,default:!1},share:{type:Boolean,default:!1},text:{type:String,default:"点击"},styles:{type:Object,default:function(){return{color:"#fff",background:"#fa5939",fontsize:30,width:0,height:20,borderRadius:0}}},layout:{type:Object,default:function(){return{position:"relative",left:0,top:0}}},padding:{type:Object,default:function(){return{left:10,top:10,right:10,bottom:10}}},link:{type:String,default:""},linkL:{type:Object},lancer:{type:Object}},data:{isShare:""},methods:{jump:function(){var t=this.data,a=t.link,n=t.linkL,r=(0,e.getJumpUrl)(a,n);(0,e.handleJump)(r,this.data.lancer)}},attached:function(){if(this.data.link&&"{"===this.data.link[0]){var e=null;try{e=JSON.parse(this.data.link)}catch(t){}null!==e&&e.hasOwnProperty("event")&&e.hasOwnProperty("props")&&"string"==typeof e.event&&"object"===t(e.props)&&"share"===e.event&&this.setData({isShare:e.event})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/button/index.js'});require("lancer-async/components/button/index.js");$gwx14_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_9 || [];
function gz$gwx14_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchend'])
Z([3,'touchstart'])
Z([3,'container'])
Z([[7],[3,'left']])
Z([3,'true'])
Z(z[4])
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_9=true;
var x=['./lancer-async/components/carousel-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_9_1()
var t7B=_mz(z,'scroll-view',['bind:touchend',0,'bind:touchstart',1,'class',1,'scrollLeft',2,'scrollWithAnimation',3,'scrollX',4],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('base-component')
_rz(z,cDC,'tree',8,xAC,o0B,gg)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,6,b9B,e,s,gg,e8B,'item','index','index')
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/carousel-container/index.wxml'] = [$gwx14_XC_9, './lancer-async/components/carousel-container/index.wxml'];else __wxAppCode__['lancer-async/components/carousel-container/index.wxml'] = $gwx14_XC_9( './lancer-async/components/carousel-container/index.wxml' );
	;__wxRoute = "lancer-async/components/carousel-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/carousel-container/index.js";define("lancer-async/components/carousel-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),e=null;Component({properties:{spotStyle:{type:Object,observer:function(t){var e=t.currentColor,r=t.preColor,n=t.borderColor;this.setData({activeDotStyle:"background: ".concat(e,";border: 1rpx solid ").concat(n,";"),defaultDotStyle:"background: ".concat(r,";border: 1rpx solid ").concat(n,";")})}},tree:Array,lancer:Object},data:{elements:[],left:0,current:0,total:0,activeDotStyle:"",defaultDotStyle:""},detached:function(){clearInterval(e),e=null},ready:function(){var e=this,r=(this.properties.tree||[]).map((function(t){var e=(t||{}).slots,r=(e&&e[0]||{}).children;return{children:void 0===r?[]:r}}));this.setData({elements:r,total:r.length}),t.createSelectorQuery().in(this).select(".container").boundingClientRect((function(t){e.containerWidth=t.width,e.setTimer()})).exec()},methods:{setTimer:function(){var t=this;e&&(clearInterval(e),e=null);var r=0,n=this.data.total;e=setInterval((function(){r===n&&(r=0),t.setData({left:t.containerWidth*r,current:r}),r++}),3e3)},touchstart:function(){clearInterval(e),e=null},touchend:function(){this.setTimer()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/carousel-container/index.js'});require("lancer-async/components/carousel-container/index.js");$gwx14_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_10 || [];
function gz$gwx14_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_10=true;
var x=['./lancer-async/components/common/countdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/common/countdown/index.wxml'] = [$gwx14_XC_10, './lancer-async/components/common/countdown/index.wxml'];else __wxAppCode__['lancer-async/components/common/countdown/index.wxml'] = $gwx14_XC_10( './lancer-async/components/common/countdown/index.wxml' );
	;__wxRoute = "lancer-async/components/common/countdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/common/countdown/index.js";define("lancer-async/components/common/countdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../utils/utils.js");function n(e){return new Date(Date.parse(e.replace(/-/g,"/"))).getTime()}function r(e,t){return(e=String(e)).length<t&&(e="0"+e),e}Component({properties:{countdown:Object,serverTime:Number,className:String},data:{curCountdownTime:""},observers:{serverTime:function(e){var t=this;e&&(this.countdownTimer&&clearInterval(this.countdownTimer),this.initCountdown(e,(function(){t.triggerEvent("success")})))}},detached:function(){this.countdownTimer&&clearInterval(this.countdownTimer)},methods:{initCountdown:function(i,o){var u=this,c=this.data.countdown,a=c.notiTimes,s=void 0===a?[]:a,m=c.copywriting,v=void 0===m?"":m;if(s.length){this.curServerTime=i;for(var d=function(){var c,a,m,d,T=s[l].notiTime;if(T&&2===T.length&&(c=i,a=e(T,2),m=a[0],d=a[1],c>n(m)&&c<n(d))){var h=0;u.countdownTimer=setInterval((function(){h++,u.curServerTime+=1e3;var i=function(t,i){var o=n(e(i,2)[1]),u=parseInt((o-t)/1e3);if(u<=0)return null;var c={hour:parseInt(u/60/60%24),minute:parseInt(u/60%60),second:parseInt(u%60)},a=r(c.hour,2),s=r(c.minute,2),m=r(c.second,2);return"".concat(a,":").concat(s,":").concat(m)}(u.curServerTime,T);if(30===h&&(h=0,(0,t.getServerTime)().then((function(e){u.curServerTime=e}))),!i)return u.setData({curCountdownTime:""}),clearInterval(u.countdownTimer),void o();var c=v.replace("{time}",i);u.setData({curCountdownTime:c})}),1e3)}},l=0;l<s.length;l++)d()}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/common/countdown/index.js'});require("lancer-async/components/common/countdown/index.js");$gwx14_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_11 || [];
function gz$gwx14_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'redpacket-content'])
Z([3,'model-cover'])
Z([3,'cover-img'])
Z([3,'widthFix'])
Z([[7],[3,'modalImage']])
Z([[2,'&&'],[[7],[3,'showTotalAmount']],[[2,'>'],[[7],[3,'totalAmountNum']],[1,0]]])
Z([3,'redpacket-content-wrapper'])
Z([a,[3,'background-color: '],[[7],[3,'modalBgColor']]])
Z([[7],[3,'tips']])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z([3,'playWayId'])
Z([3,'gotoDetail'])
Z([3,'item'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'coupon']],[3,'playWayId']])
Z([[6],[[7],[3,'coupon']],[3,'couponJumpUrl']])
Z(z[16])
Z([3,'item-content'])
Z([3,'item-money'])
Z([3,'money'])
Z([[6],[[7],[3,'coupon']],[3,'discountText']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'discount']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'discountText']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'coupon']],[3,'money']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'discount']]]],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'discountText']]]])
Z([[6],[[7],[3,'coupon']],[3,'isShowMoneyIcon']])
Z([[6],[[7],[3,'coupon']],[3,'couponTypeSubText']])
Z([3,'item-content-right'])
Z([3,'item-description'])
Z([3,'description'])
Z([[6],[[7],[3,'coupon']],[3,'priceDetail']])
Z(z[9])
Z([3,'i'])
Z(z[30])
Z(z[9])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'coupon']],[3,'priceDetail']],[3,'length']],[1,1]]])
Z([[2,'||'],[[6],[[7],[3,'coupon']],[3,'descriptionText']],[[6],[[7],[3,'coupon']],[3,'zgDiscountText']]])
Z([[6],[[7],[3,'coupon']],[3,'zgDiscountText']])
Z([[6],[[7],[3,'coupon']],[3,'hfMobileNo']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'beginTime']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'MAOYAN_MOVIE_COUPON']]])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'couponJumpUrl']],[[2,'!=='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'LOAN_LIMIT_PACKAGE']]])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'couponJumpUrl']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'LOAN_LIMIT_PACKAGE']]])
Z([[2,'&&'],[[7],[3,'alreadyStatus']],[[7],[3,'alreadyLink']]])
Z([[7],[3,'showJumpBtn']])
Z([3,'closeModal'])
Z([3,'_img close-btn'])
Z([3,'https://p0.meituan.net/travelcube/d502349027bd37365a888a842069ab5a3379.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_11=true;
var x=['./lancer-async/components/common/redpacket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_11_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',1,e,s,gg)
var aJC=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(oHC,aJC)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,5,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
_(cGC,oHC)
var tKC=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,8,e,s,gg)){eLC.wxVkey=1
}
else{eLC.wxVkey=2
var xOC=_v()
_(eLC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_mz(z,'view',['bindtap',13,'class',1,'data-index',2,'data-playid',3,'data-url',4,'key',5],[],cRC,fQC,gg)
var oVC=_n('view')
_rz(z,oVC,'class',19,cRC,fQC,gg)
var lWC=_n('view')
_rz(z,lWC,'class',20,cRC,fQC,gg)
var tYC=_n('view')
_rz(z,tYC,'class',21,cRC,fQC,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,22,cRC,fQC,gg)){eZC.wxVkey=1
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,23,cRC,fQC,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(tYC,o2C)
if(_oz(z,24,cRC,fQC,gg)){o2C.wxVkey=1
var x3C=_v()
_(o2C,x3C)
if(_oz(z,25,cRC,fQC,gg)){x3C.wxVkey=1
}
x3C.wxXCkey=1
}
eZC.wxXCkey=1
b1C.wxXCkey=1
o2C.wxXCkey=1
_(lWC,tYC)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,26,cRC,fQC,gg)){aXC.wxVkey=1
}
aXC.wxXCkey=1
_(oVC,lWC)
var o4C=_n('view')
_rz(z,o4C,'class',27,cRC,fQC,gg)
var h7C=_n('view')
_rz(z,h7C,'class',28,cRC,fQC,gg)
var c9C=_n('view')
_rz(z,c9C,'class',29,cRC,fQC,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,30,cRC,fQC,gg)){o0C.wxVkey=1
var aBD=_v()
_(o0C,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_v()
_(oFD,oHD)
if(_oz(z,35,bED,eDD,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
return oFD
}
aBD.wxXCkey=2
_2z(z,33,tCD,cRC,fQC,gg,aBD,'i','index','index')
}
else if(_oz(z,36,cRC,fQC,gg)){o0C.wxVkey=2
var fID=_v()
_(o0C,fID)
if(_oz(z,37,cRC,fQC,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,38,cRC,fQC,gg)){lAD.wxVkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(h7C,c9C)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,39,cRC,fQC,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(o4C,h7C)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,40,cRC,fQC,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,41,cRC,fQC,gg)){c6C.wxVkey=1
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(oVC,o4C)
_(cUC,oVC)
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=2
_2z(z,11,oPC,e,s,gg,xOC,'coupon','index','playWayId')
}
var bMC=_v()
_(tKC,bMC)
if(_oz(z,42,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(tKC,oNC)
if(_oz(z,43,e,s,gg)){oNC.wxVkey=1
}
eLC.wxXCkey=1
bMC.wxXCkey=1
oNC.wxXCkey=1
_(cGC,tKC)
var cJD=_mz(z,'image',['alt',-1,'bindtap',44,'class',1,'src',2],[],e,s,gg)
_(cGC,cJD)
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/common/redpacket/index.wxml'] = [$gwx14_XC_11, './lancer-async/components/common/redpacket/index.wxml'];else __wxAppCode__['lancer-async/components/common/redpacket/index.wxml'] = $gwx14_XC_11( './lancer-async/components/common/redpacket/index.wxml' );
	;__wxRoute = "lancer-async/components/common/redpacket/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/common/redpacket/index.js";define("lancer-async/components/common/redpacket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../utils/utils.js"),o=require("../../../utils/utils-redpacket.js"),a=require("../../../utils/url-format.js");Component({data:{showMask:!1,totalAmountNum:0},properties:{init:Boolean,preview:Boolean,_id:String,lancer:Object,successShow:Boolean,jumpClose:Boolean,modalImage:String,modalBgColor:String,maxHeight:Number,showBtn:Boolean,jumpBtn:Object,showTotalAmount:Boolean,totalAmount:Object,statusTextColor:String,alreadyLink:String,aleadyButtonColor:String,already:String,unqualified:String,out:String,failure:String,success:String,alreadyTaken:String,unqualifiedTaken:String,outTaken:String,failTaken:String,alreadyStatus:Boolean,loginoutMes:String,limitText:String},observers:{init:function(e,n){e&&!n&&this.redeem()}},methods:{redeem:function(){var a=this;return n(e().mark((function n(){var i,c,u,s,r,p,m,l,d,y,T,x,b,f,g,h,S,k,M,U,O,C,_,w,I,N;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data._id){e.next=2;break}return e.abrupt("return");case 2:return i=a.data.lancer.pageInfo.pageId,c=void 0===i?"":i,e.next=5,(0,o.redeemRedpacket)(a.data._id,c);case 5:if(u=e.sent,a.setData({tips:""}),s=u.code,r=u.data,p=!1,m="",l="",d="",y=a.data,T=y.success,x=y.failTaken,b=y.unqualifiedTaken,f=y.alreadyTaken,g=y.outTaken,h=y.showBtn,S=y.failure,k=y.already,M=y.unqualified,U=y.out,O=y.name,C=y.successShow,_=y.loginoutMes,w=y.limitText,0===s?(p=!0,T&&(d=T),a.setData({showJumpBtn:h,coupons:a.formate(u.data)}),l="success"):2003===s?(I=[],r.forEach((function(e){[2005,2006,2009,2010,2023].includes(e.code)&&I.push(e.code)})),m=S,l="fail",d=x,I.indexOf(2010)>-1&&(m=M,l="unqualified",d=b),(I.indexOf(2006)>-1||I.indexOf(2009)>-1)&&(m=U,l="out",d=g),I.indexOf(2005)>-1&&(m=k,l="already",d=f,a.setData({alreadyStatus:!0}),a.triggerEvent("already",!0)),I.indexOf(2023)>-1&&(m="领取失败，先绑定手机号再来领取吧")):2001===s||1003===s?(m=M,l="unqualified",d=b):2002===s?m=u.msg:-1001===s?(m=_||S,l="fail",d=_?"":x):403===s?(m=w||S,l="fail",d=w?"":x):(m=S,l="fail",d=x),"success"===l||"directly"!==O||!C){e.next=17;break}return a.closeModal(),e.abrupt("return");case 17:d?a.takenJump(d):(p||"directly"===O?(N=!0,a.moduleReport("MV",{},"b_group_qjw3uhy5_mv")):(N=!1,t.wx.showToast({title:m,icon:"none"})),a.setData({tips:m,showMask:N}));case 18:case"end":return e.stop()}}),n)})))()},closeModal:function(){this.setData({showMask:!1,showJumpBtn:!1})},gotoDetail:function(e){var n=e.currentTarget.dataset,t=n.url,o=n.index,a=n.playid;t&&(this.linkJump(t,this.data.jumpClose),this.moduleReport("MC",{playWayId:a,play_type_id:a,index:o,area_title:"天降红包",source:-999},"b_cw35u61m",!0,this))},go:function(){this.data.jumpBtn.jumpUrl&&this.linkJump(this.data.jumpBtn.jumpUrl,this.data.jumpClose)},tipsClick:function(){this.data.alreadyLink&&this.linkJump(this.data.alreadyLink,!1)},linkJump:function(e,n){this.moduleReport("MC",{},"b_group_qjw3uhy5_mc");var o="";if(0===e.indexOf("/"))o=e;else if(0===e.indexOf("knbwxmini://")){var i=(0,a.qparams)(e).path;o=decodeURIComponent(i||"/pt-skyline/coupons/coupons")}else o="/pt-skyline/coupons/coupons";n?t.wx.redirectTo({url:o}):t.wx.navigateTo({url:o})},formate:function(e){var n=this,t=[];return e.forEach((function(e){if(0===e.code){var o,a,i,c,u,s=e.couponSendResult||{},r=s.couponType,p=s.financePromoType,m=s.money,l=s.title,d=s.description,y=s.maxUseMoney,T=s.minUseMoney,x=s.priceDetail,b=s.businessCouponType,f=s.beginTime,g=s.endTime,h=s.discount,S=s.extend,k=void 0===S?{}:S,M={playWayId:e.playWayId,couponType:r,financePromoType:p,couponTypeSubText:"抵用券",money:m,title:l,description:d,maxUseMoney:y,minUseMoney:T,priceDetail:x,businessCouponType:b,couponJumpUrl:e.couponJumpUrl,beginTime:n.getDate(f),endTime:n.getDate(g)};switch(r){case"DAOCAN_OFFLINE":M.couponTypeSubText="",o="优惠",M.money=0;break;case"MOBIKE_COUPON":2===b?(M.couponTypeSubText="",o="".concat((100*h/10).toFixed(1),"折"),M.money=0):5===b&&(M.couponTypeSubText="");break;case"MEITUAN_BIKE":M.couponTypeSubText="",10===b?(M.money="",o=k.days+"天",a=k.instructions,M.beginTime="",M.endTime=""):11===b?(M.money="",o=k.times+"次",a=k.instructions,M.beginTime="",M.endTime=""):2===b&&(o="".concat((100*h/10).toFixed(1),"折"),M.money=0);break;case"XIAOXIANG_COUPON":2===b?(M.money="",M.couponTypeSubText="折扣券",M.discount=100*h,a="最高抵扣".concat(M.maxUseMoney,"元")):3===b?(o="免运费",a=M.description,M.couponTypeSubText="",M.money=""):a="满".concat(M.minUseMoney,"元可用");break;case"FINANCE":2===b?(M.couponTypeSubText="折扣券",a="最高抵扣".concat(M.maxUseMoney,"元"),o=parseFloat((100*h/10).toFixed(1))+"折"):a="满".concat(M.minUseMoney,"元可用");break;case"CONSUMER_FINANCE_COUPON":4===b?(M.couponTypeSubText="免息券",o="",M.money+="天免息"):2===b&&(M.money=parseFloat((100*h/10).toFixed(1))+"折",M.couponTypeSubText="利率折扣券"),a=k.minConsume?"借满".concat(k.minConsume,"元可用"):k.maxConsume?"限".concat(k.maxConsume,"元内使用"):"即借即用";break;case"JL_REDPACKET":2===b?(M.money=10*h+"折",M.couponTypeSubText="折扣券",a=y?"满".concat(M.minUseMoney,"元后可用，最高优惠").concat(y,"元"):"满".concat(M.minUseMoney,"元后可用")):a="满".concat(M.minUseMoney,"元可用");break;case"BUS_COUPON":5===b?(a="满".concat(T,"可用"),k.isCard&&(M.couponTypeSubText="抵扣卡",a="可用次数".concat(k.canUseTimes,"次，单次抵扣").concat(m,"元"),M.money=parseFloat((m*parseInt(k.canUseTimes)).toFixed(10)))):2===b&&(M.money=10*h+"折",M.couponTypeSubText="折扣券",a="最高抵扣".concat(y,"元"),k.isCard&&(M.couponTypeSubText="折扣卡",a="可用次数"+k.canUseTimes,a="可用次数".concat(k.canUseTimes,"，最高抵扣").concat(y,"元")));break;case"MAOYAN_MOVIE_COUPON":5===b?(a="满".concat(T,"元可用"),M.couponTypeSubText="抵扣券",M.money=m):6===b&&(M.couponTypeSubText="兑换券",M.money=M.money?M.money:"兑换",a="".concat(T,"元以下座位可用"),"2"===k.productTypes&&(a="".concat(T,"元以下商品可用"))),T<=0&&(a="");break;case"TAXI_COUPON":2===b?(M.money=parseFloat((100*h/10).toFixed(1))+"折",M.couponTypeSubText="折扣券",a="满".concat(M.minUseMoney,"元可用，最高抵扣").concat(M.maxUseMoney,"元")):5===b&&(a="满".concat(T,"元可用，最高抵扣").concat(M.maxUseMoney,"元"));break;case"ZHENGUO":2===b?(M.couponTypeSubText="最大抵扣",M.money=y,a="满".concat(T,"可用"),i="折扣券：".concat((100*h/10).toFixed(1),"折")):5===b&&(a="满".concat(T,"元可用"));break;case"MIS":7===b?(M.couponTypeSubText="抵扣券",a="满".concat(T,"元可用"),c="给".concat(k.mobileNo,"充值可用")):a="满".concat(T,"元可用");break;case"LOAN_LIMIT_PACKAGE":9===b&&(M.money="?",M.couponTypeSubText="提额包",u="请在".concat(k.packageValidDays,"天内前往提额专区拆开"));break;case"MIDAS_COUPON":6===b&&(M.money="",o="奖券",a="详情在“我的-卡券列表”查看",M.couponTypeSubText="");break;default:a="满".concat(M.minUseMoney,"元可用")}M.moneySize=n.handleMoneySize(M.money),M.isShowMoneyIcon="number"==typeof M.money||"?"===M.money,M.discountText=o,M.descriptionText=a,M.zgDiscountText=i,M.hfMobileNo=c,M.loanDaylimit=u,"抵用券"===M.couponTypeSubText&&n.setData({totalAmountNum:n.data.totalAmountNum+M.money}),t.push(M)}})),t},getDate:function(e){return e?"".concat(new Date(e).getFullYear(),"年").concat(new Date(e).getMonth()+1,"月").concat(new Date(e).getDate(),"日"):""},handleMoneySize:function(e){return"?"===e?"62rpx":"string"==typeof e?"32rpx":e>999||(e+"").indexOf(".")>-1&&(e+"").length>3?"40rpx":"62rpx"},takenJump:function(e){(0,t.handleJump)(e,this.data.lancer)},moduleReport:function(e,n,o,a,i){var c=this.data.lancer.getPageInfo().cid,u=this.data.lancer.getPageInfo().category;(0,t.lxReport)({type:e,cid:c,category:u,bid:o,valLab:n,tag:a,ctx:i})},stopTouch:function(){return!1}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/common/redpacket/index.js'});require("lancer-async/components/common/redpacket/index.js");$gwx14_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_12 || [];
function gz$gwx14_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'call'])
Z([a,[3,'_div block-container-child '],[[2,'?:'],[[2,'!'],[[7],[3,'visible']]],[1,'lazy'],[1,'']]])
Z([a,[3,'background-color: '],[[7],[3,'color']],[3,'; min-height: '],[[2,'*'],[1,100],[[7],[3,'height']]],[3,'vh; width: '],[[2,'?:'],[[7],[3,'setWidth']],[[2,'+'],[[7],[3,'width']],[1,'rpx']],[1,'auto']],[3,'; margin: '],[[6],[[7],[3,'margin']],[3,'top']],[3,'rpx '],[[6],[[7],[3,'margin']],[3,'right']],[3,'rpx '],[[6],[[7],[3,'margin']],[3,'bottom']],[3,'rpx '],[[6],[[7],[3,'margin']],[3,'left']],[3,'rpx; padding: '],[[6],[[7],[3,'padding']],[3,'top']],[3,'rpx '],[[6],[[7],[3,'padding']],[3,'right']],[3,'rpx '],[[6],[[7],[3,'padding']],[3,'bottom']],[3,'rpx '],[[6],[[7],[3,'padding']],[3,'left']],[3,'rpx;']])
Z([a,[3,'anchor-container '],[[2,'?:'],[[7],[3,'anchor']],[[2,'+'],[1,'anchor-container-'],[[7],[3,'anchor']]],[1,'']]])
Z([[2,'&&'],[[7],[3,'visible']],[[7],[3,'ifLocal']]])
Z([3,'_div content'])
Z([[7],[3,'background']])
Z([3,'_div block-page-background-image'])
Z([[7],[3,'repeat']])
Z([3,'onImageLoadSuccess'])
Z([3,'_img'])
Z([3,'widthFix'])
Z(z[6])
Z([3,'height: auto'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'visible']]],[[7],[3,'ifLocal']]])
Z(z[10])
Z([[7],[3,'gif']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_12=true;
var x=['./lancer-async/components/container-child/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_12_1()
var oLD=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',3,e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,4,e,s,gg)){oND.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',5,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,6,e,s,gg)){tQD.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',7,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,8,e,s,gg)){bSD.wxVkey=1
}
else{bSD.wxVkey=2
var oTD=_mz(z,'image',['bindload',9,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(bSD,oTD)
}
bSD.wxXCkey=1
bSD.wxXCkey=3
_(tQD,eRD)
}
var xUD=_n('slot')
_(aPD,xUD)
tQD.wxXCkey=1
tQD.wxXCkey=3
_(oND,aPD)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,14,e,s,gg)){lOD.wxVkey=1
var oVD=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(lOD,oVD)
}
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
_(oLD,cMD)
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/container-child/index.wxml'] = [$gwx14_XC_12, './lancer-async/components/container-child/index.wxml'];else __wxAppCode__['lancer-async/components/container-child/index.wxml'] = $gwx14_XC_12( './lancer-async/components/container-child/index.wxml' );
	;__wxRoute = "lancer-async/components/container-child/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/container-child/index.js";define("lancer-async/components/container-child/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2"),o=e(require("../../utils/static-map.js")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),c=require("../../../npm/@mtfe/mt-weapp-sdks/index.js").citySDK,s=getApp();s.Lancer.config;Component({properties:{color:String,background:String,href:String,lazyLoad:{type:Boolean,value:!0},repeat:Boolean,height:Number,padding:Object,margin:Object,setWidth:Boolean,width:Number,ifLocalConfig:String,anchor:String,imageLoadEvent:String,lancer:Object},data:{visible:!1,ifLocal:!0,gif:"https://p0.meituan.net/travelcube/f101608a8db2af990acf5ef199c262073777.gif"},attached:function(){var e=(this.properties||{}).background,t=e&&o.default[e],n=t?"../../".concat(t):"";this.setData(r({visible:!this.data.lazyLoad},n&&{background:n})),this.didShow=!1;var a=this.data.lancer;this.listen=this.listenJump.bind(this),a.event.on("jump2AnchorPoint",this.listen)},detached:function(){var e=this.data.lancer;this.observer&&this.observer.disconnect(),this.observer=null,e.event.off("jump2AnchorPoint",this.listen)},ready:function(){"nodis"!==this.data.ifLocalConfig&&this.getUserAndLocal(),this.lazyLoadFunc()},methods:{lazyLoadFunc:function(){var e=this;this.data.lazyLoad&&(this.observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:50}),this.observer.observe(".block-container-child",(function(){e.didShow?e.observer.disconnect():e.setData({visible:!0},(function(){console.log("visible",e.data.visible)}))})))},onImageLoadSuccess:function(){this.data.lancer.event.emit("backgroundImageLoad")},call:function(e){console.log("点击事件",e)},getUserAndLocal:function(){var e=this;return a(n().mark((function t(){var a,r,o,i,c,l,u,d;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=s.globalData,r=a.token,!(o=a.userId)){t.next=14;break}return i=Number(o),t.next=5,e.getCityId();case 5:return c=t.sent,t.next=8,e.getLocation();case 8:l=t.sent,u=l.lat,d=l.lng,e.fetchUserLocal(i,r,"".concat(u,",").concat(d),c),t.next=15;break;case 14:e.setData({ifLocal:"nodis"===e.data.ifLocalConfig||"local"===e.data.ifLocalConfig});case 15:case"end":return t.stop()}}),t)})))()},getCityId:function(){return new Promise(function(){var e=a(n().mark((function e(t){var a,r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c.getCityInfo();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0={id:1};case 5:a=e.t0,r=a.id,t(r);case 8:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}())},getLocation:function(){return new Promise(function(){var e=a(n().mark((function e(t){var a,r,o,i,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,c.getLocation();case 2:if(e.t0=e.sent,e.t0){e.next=5;break}e.t0={};case 5:a=e.t0,r=a.latitude,o=a.longitude,i=Math.round(100*r)/100,s=Math.round(100*o)/100,t({lat:i,lng:s});case 11:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}())},fetchUserLocal:function(e,t,n,a){var r=this;e&&t&&n&&null!=a?i.request({url:"https://ihotel.meituan.com/topcube/api/toc/userprofile/offSiteLabel",method:"POST",data:{mtUserId:e,uuid:t,coord:n,browseCityId:a},header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(e){var t=e.data.data;console.log("resresresres",t),r.userLocal=t?"local":"nolocal",r.setData({ifLocal:"nodis"===r.data.ifLocalConfig||r.data.ifLocalConfig===r.userLocal})},fail:function(e){console.log("errerrerrerr",e)}}):this.setData({ifLocal:"nodis"===this.data.ifLocalConfig||"local"===this.data.ifLocalConfig})},jump2Anchor:function(e){console.log("jump2Anchor",e);var n=this.createSelectorQuery(),a=".anchor-container-".concat(this.data.anchor);n.select(a).boundingClientRect(),n.selectViewport().scrollOffset(),n.exec((function(n){console.log("res",n);var a=t(n,2),r=a[0],o=a[1],c=r&&r.top||0,s=r&&r.height||0,l=o&&o.scrollTop||0,u=l+c-s/2-e;console.log("offsetTopVal",l,c,u),i.pageScrollTo({scrollTop:u})}))},listenJump:function(e){var t=e.href,n=e.offsetTop;t===this.data.anchor&&this.jump2Anchor(n||0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/container-child/index.js'});require("lancer-async/components/container-child/index.js");$gwx14_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_13 || [];
function gz$gwx14_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([3,'baopin-container'])
Z([[7],[3,'containerStyle']])
Z([3,'widthFix'])
Z([[7],[3,'headerImage']])
Z([3,'height: auto;'])
Z([[7],[3,'activeTabId']])
Z([3,'true'])
Z(z[7])
Z([[7],[3,'autoplay']])
Z([3,'autoSwitch'])
Z([[7],[3,'activeTabIndex']])
Z([a,[3,'min-height: '],[[2,'||'],[[6],[[7],[3,'swiperHeightList']],[[7],[3,'activeTabIndex']]],[[7],[3,'defaultHeight']]],[3,'rpx']])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([a,[3,'card-height-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'allTabDataList']],[[7],[3,'index']]])
Z([[6],[[6],[[7],[3,'allTabDataList']],[[7],[3,'index']]],[3,'noData']])
Z(z[3])
Z([3,'https://p0.meituan.net/travelcube/e23fa08e8b1dbf8ea1b4cec63194932555691.png@0_0_495_276a'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[6],[[7],[3,'allTabDataList']],[[7],[3,'index']]],[3,'list']])
Z(z[20])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'card']]],[[8],'tabIndex',[[7],[3,'index']]]],[[8],'cardIndex',[[7],[3,'cardIndex']]]],[[8],'priceBg',[[7],[3,'priceBg']]]],[[8],'newImage',[[7],[3,'newImage']]]],[[8],'secondHalf',[[7],[3,'secondHalf']]]],[[8],'discountIcon',[[7],[3,'discountIcon']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]])
Z(z[21])
Z([[6],[[6],[[7],[3,'allTabDataList']],[[7],[3,'index']]],[3,'watchMore']])
Z([3,'onClickWatchMoreBtn'])
Z(z[3])
Z([[6],[[7],[3,'moreConfig']],[3,'moreBtnImgUrl']])
Z([a,[3,'width:'],[[6],[[7],[3,'moreConfig']],[3,'moreBtnWidth']],[3,'rpx;height '],[[6],[[7],[3,'moreConfig']],[3,'moreBtnHeight']],[3,'rpx;']])
Z(z[21])
Z([3,'onClickCard'])
Z([3,'baopin-card baopin-card-mv'])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'tabIndex']])
Z([[2,'?:'],[[2,'<'],[[2,'%'],[[7],[3,'cardIndex']],[1,3]],[1,2]],[1,'margin-right: 6rpx'],[1,'']])
Z([3,'top'])
Z([3,'image-component'])
Z(z[7])
Z([[7],[3,'imageUrl']])
Z([[2,'==='],[[7],[3,'bizType']],[1,'maoyan']])
Z([3,'_img'])
Z([[7],[3,'discountIcon']])
Z([[2,'&&'],[[6],[[7],[3,'formatSheng']],[1,0]],[[2,'==='],[[7],[3,'formatMarketTag']],[1,'省']]])
Z([3,'save'])
Z([[6],[[7],[3,'formatSheng']],[1,1]])
Z(z[42])
Z(z[43])
Z([[2,'&&'],[[7],[3,'formatMarketTag']],[[2,'!=='],[[7],[3,'formatMarketTag']],[1,'省']]])
Z([3,'new'])
Z([[2,'=='],[[7],[3,'formatMarketTag']],[1,'新人专享']])
Z(z[42])
Z([[7],[3,'newImage']])
Z([[2,'=='],[[7],[3,'formatMarketTag']],[1,'第二份半价']])
Z(z[42])
Z([[7],[3,'secondHalf']])
Z([[7],[3,'buTag']])
Z([[7],[3,'saleCount']])
Z([3,'detail'])
Z([[7],[3,'subTitle']])
Z([3,'price'])
Z([3,'price-line'])
Z([[7],[3,'priceBg']])
Z([3,'price-container'])
Z(z[41])
Z([[7],[3,'formatOriginPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_13=true;
var x=['./lancer-async/components/dacu-baopin-floor/floor/index.wxml'];d_[x[0]]={}
d_[x[0]]["card"]=function(e,s,r,gg){
var z=gz$gwx14_XC_13_1()
var b=x[0]+':card'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/dacu-baopin-floor/floor/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',32,'class',1,'data-card-index',2,'data-tab-index',3,'style',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',37,e,s,gg)
var hG=_mz(z,'image',['class',38,'lazyLoad',1,'src',2],[],e,s,gg)
_(xC,hG)
var oD=_v()
_(xC,oD)
if(_oz(z,41,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(oD,oH)
}
else if(_oz(z,44,e,s,gg)){oD.wxVkey=2
var cI=_n('view')
_rz(z,cI,'class',45,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,46,e,s,gg)){oJ.wxVkey=1
}
var lK=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(cI,lK)
oJ.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(xC,fE)
if(_oz(z,49,e,s,gg)){fE.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',50,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,51,e,s,gg)){tM.wxVkey=1
var bO=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(tM,bO)
}
var eN=_v()
_(aL,eN)
if(_oz(z,54,e,s,gg)){eN.wxVkey=1
var oP=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(eN,oP)
}
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
_(fE,aL)
}
var cF=_v()
_(xC,cF)
if(_oz(z,57,e,s,gg)){cF.wxVkey=1
var xQ=_v()
_(cF,xQ)
if(_oz(z,58,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
}
oD.wxXCkey=1
oD.wxXCkey=3
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(oB,xC)
var oR=_n('view')
_rz(z,oR,'class',59,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,60,e,s,gg)){fS.wxVkey=1
}
var cT=_n('view')
_rz(z,cT,'class',61,e,s,gg)
var hU=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(cT,hU)
var oV=_n('view')
_rz(z,oV,'class',64,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,65,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,66,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(cT,oV)
_(oR,cT)
fS.wxXCkey=1
_(oB,oR)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_13_1()
var cXD=_v()
_(r,cXD)
if(_oz(z,0,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oZD=_mz(z,'image',['mode',3,'src',1,'style',2],[],e,s,gg)
_(hYD,oZD)
var c1D=_mz(z,'scroll-view',['scrollIntoView',6,'scrollWithAnimation',1,'scrollX',2],[],e,s,gg)
_(hYD,c1D)
var o2D=_mz(z,'swiper',['autoplay',9,'bindchange',1,'current',2,'style',3],[],e,s,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_n('view')
_rz(z,x9D,'class',15,e6D,t5D,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,16,e6D,t5D,gg)){o0D.wxVkey=1
var fAE=_v()
_(o0D,fAE)
if(_oz(z,17,e6D,t5D,gg)){fAE.wxVkey=1
var cBE=_mz(z,'image',['mode',18,'src',1],[],e6D,t5D,gg)
_(fAE,cBE)
}
else{fAE.wxVkey=2
var oDE=_v()
_(fAE,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_v()
_(aHE,eJE)
var bKE=_oz(z,25,lGE,oFE,gg)
var oLE=_gd(x[0],bKE,e_,d_)
if(oLE){
var xME=_1z(z,24,lGE,oFE,gg) || {}
var cur_globalf=gg.f
eJE.wxXCkey=3
oLE(xME,xME,eJE,gg)
gg.f=cur_globalf
}
else _w(bKE,x[0],1,1548)
return aHE
}
oDE.wxXCkey=2
_2z(z,22,cEE,e6D,t5D,gg,oDE,'card','cardIndex','cardIndex')
var hCE=_v()
_(fAE,hCE)
if(_oz(z,26,e6D,t5D,gg)){hCE.wxVkey=1
var oNE=_mz(z,'image',['bindtap',27,'mode',1,'src',2,'style',3],[],e6D,t5D,gg)
_(hCE,oNE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
}
fAE.wxXCkey=1
fAE.wxXCkey=3
fAE.wxXCkey=3
}
else{o0D.wxVkey=2
}
o0D.wxXCkey=1
o0D.wxXCkey=3
_(b7D,x9D)
return b7D
}
l3D.wxXCkey=4
_2z(z,13,a4D,e,s,gg,l3D,'item','index','index')
_(hYD,o2D)
_(cXD,hYD)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-baopin-floor/floor/index.wxml'] = [$gwx14_XC_13, './lancer-async/components/dacu-baopin-floor/floor/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-baopin-floor/floor/index.wxml'] = $gwx14_XC_13( './lancer-async/components/dacu-baopin-floor/floor/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-baopin-floor/floor/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-baopin-floor/floor/index.js";define("lancer-async/components/dacu-baopin-floor/floor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty"),e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../utils/bu-venue.js"),i=require("../../../utils/url-format.js"),r=require("../../../utils/utils.js"),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),o={tabMC:"b_group_em2lq8nb_mc",tabMV:"b_group_em2lq8nb_mv",cardMC:"b_group_t2t7py08_mc",cardMV:"b_group_t2t7py08_mv",watchMoreMC:"b_group_xt3qpxul_mc",watchMoreMV:"b_group_xt3qpxul_mv"},s={daocan:"DAOCAN_DEAL",tuanhaohuo:"SKU_MALL",maicai:"SKU_LINGSHOU",super_market:"SPU_SHANGOU",liren:"DAOZONG_DEAL",menpiao:"LVYOU_MENPIAO_DEAL",youxuan:"SKU_YOUXUAN"},c=6,d=4,b=1,l="lancer_dacu_baopin_floor_render",u="lancer_dacu_baopin_floor_navigate";function p(t,e,a,i){var r=t&&e?"linear-gradient(90deg,".concat(t,",").concat(e,")"):t||e;return"background-image: ".concat(r,";margin-right:").concat(i>0?i:0,"rpx;color:").concat(a||"#fff",";")}Component({properties:{activityId:String,scene:{type:String,value:"config"},sameModuleIndex:{type:Number,value:0},modeId:Number,area:String,headerImage:String,tabArray:Array,containerStyleConfig:{type:Object,value:null,observer:function(t){var e="";if(t){var a=t.radius,i=t.bgColor,r=t.paddingB,n=t.paddingL,o=t.paddingR,s=t.paddingT,c=t.marginB;e+="padding: ".concat(s||0,"rpx ").concat(o||0,"rpx ").concat(r||0,"rpx ").concat(n||0,"rpx;"),e+="background:".concat(i||"#fff",";"),e+="border-radius:".concat(a,"rpx;"),e+="margin-bottom:".concat(c||0,"rpx;")}this.setData({containerStyle:e})}},tabStyle:{type:Object,value:null,observer:function(t){var e="",a="",i="";if(t){var r=t.bgColor,n=t.paddingB,o=t.paddingL,s=t.paddingR,c=t.paddingT,d=t.startTabColor,b=t.endTabColor,l=t.fontColor,u=t.onStartTabColor,v=t.onEndTabColor,h=t.onFontColor,g=t.marginPadding;e="padding: ".concat(c||0,"rpx ").concat(s||0,"rpx ").concat(n||0,"rpx ").concat(o||0,"rpx;background:").concat(r||"transparent",";"),a=p(u,v,h,g),i=p(d,b,l,g)}this.setData({activeTabStyle:a,defaultTabStyle:i,tabContainerStyle:e})}},colorConfig:Object,moreConfig:Object,noDataStyle:Object,autoplay:Boolean,lancer:Object,forceTabId:String,floorIndex:Number,baopinItems:String,whetherJump:Boolean,hrefUrl:String,urlExtraConfig:Object},data:e({compVisible:!0,activeTabIndex:0,activeTabId:"",tabList:[],allTabDataList:[],swiperHeightList:[],defaultHeight:888,containerStyle:"",tabContainerStyle:"",defaultTabStyle:"",activeTabStyle:""},{newImage:"https://p1.meituan.net/travelcube/68f8d16baa215f463b17be381d37d8335769.png",discountIcon:"https://p0.meituan.net/travelcube/895ad32416eeb6a4c0e438e532ddfe885673.png@131w_53h_80q",secondHalf:"https://p0.meituan.net/travelcube/48c2319bd1c8f8fe99225244d17e582311641.png@97w_69h_80q",priceBg:"https://p0.meituan.net/travelcube/977cdea76014293ce06dac0c0d17c81f5883.png@202w_66h_80q"}),attached:function(){this.tabList=[],this.lxTabList=[],this.lxAllTabDataList=[],this.allTabDataList=[],this.swiperHeightList=[]},detached:function(){var t=this;["lazyLoadObserver","tabObserver","cardObserver","btnObserver"].map((function(e){t.disconnectObserver(e)}))},ready:function(){this.initLazyLoadObserver()},methods:{getTabList:function(){var t=this,i=this.data,r=i.area,n=i.floorIndex,o=i.forceTabId,s=i.activityId,c=i.sameModuleIndex;(0,a.getVenueData)({scene:"BaopinPromotionTabList",activityId:s,sameModuleIndex:c}).then((function(a){if(a&&a.data){var i=a.data,s=i.code,c=i.data;if(0===s&&c&&c.length>0){var d=0,b="",l=[],u=0;c.map((function(a){var i=a||{},s=i.buId,c=i.bizData||{},p=c.PROMOTION_TAB_NAME,v=c.trace,h=-999;try{h=(v&&JSON.parse(v)||{}).stid||h}catch(t){}if(s&&p){0===u&&(b=s),s===o&&(d=u,b=s);var g={tab_id:s,tab_index:u,tab_name:p};l.push(g),t.tabList.push({data:g,clickTimes:0}),t.lxTabList.push({params:e(e({},g),{},{stid:h,label_name:r,index:n}),hasReportBtn:!1,hasReport:!1}),u++}}));var p=t.tabList.length;return["allTabDataList","lxAllTabDataList","swiperHeightList"].map((function(e){t[e]=new Array(p).fill(null)})),void t.setData({compVisible:l.length>0,activeTabIndex:d,activeTabId:b,tabList:l},(function(){t.initTabObserver(),t.getTabDataList(b,d)}))}}t.setData({compVisible:!1})}))},getForceItems:function(t){var e=this.data,a=e.forceTabId,i=e.baopinItems,r=[];if(a===t&&i)try{i=JSON.parse(decodeURIComponent(i)),(r=Object.keys(i).map((function(t){var e=i[t]||{};return{itemId:t,aggItemType:e.a,poiId:e.p,sortIdx:e.i}}))).sort((function(t,e){return t.sortIdx>e.sortIdx?1:-1}))}catch(t){}var n={};return r.map((function(t,e){t&&t.itemId&&["itemId","aggItemType","poiId"].map((function(a){t[a]&&(n["forceItems[".concat(e,"].").concat(a)]=t[a])}))})),n},getTabDataList:function(i,r){var n=this;if(this.allTabDataList[r])this.setTabData(i,r,"init",!1);else{var o=this.data,s=o.moreConfig,c=o.activityId,d=o.sameModuleIndex,b=(s||{}).height,l=void 0===b?60:b,u=this.getForceItems(i);(0,a.getVenueData)(e({scene:"BaopinActivityArea",activityId:c,sameModuleIndex:d,"bizData[requestTargetIdList]":i},u)).then((function(e){if(e&&e.data){var a=e.data,o=a.code,s=a.data;if(0===o&&s&&s[0])return n.allTabDataList[r]=n.formatTabDataList(i,r,s[0]),void n.setTabData(i,r,"init",!1)}n.setData(t(t({},"allTabDataList[".concat(r,"]"),{noData:!0}),"swiperHeightList[".concat(r,"]"),828+l))}))}},formatTabDataList:function(t,e,r){var n=[],o=[],c=r.biz,d=r.globalId,b=r.itemResponseList,l=this.data,u=l.area,p=l.tabList,v=l.floorIndex,h=(l.urlExtraConfig||{}).mtMallGSource,g=(p&&p[e]||{}).tab_name,f=void 0===g?"":g;if(b&&b.length>2){var m=0;return b.forEach((function(r){if(r){r.biz||(r.biz=c);var b=s[r.biz],l=r.mge,p=r.iUrl,g=r.itemName,T=r.extension,I=r.buVenueBuried,x=r.saleCount,y=T||{},O=y.wishNum,_=y.movieScore,L=I||{},D=L.stid,M=L.trace,C=L.itemId,R=L.itemType,w=L.buCode,S=L.supplyActivityId,A=L.supplyTags,P=x>0?x>9999?"1w+":x:0,B=(0,a.formatCardImgUrl)(r.imageUrl,232,178),N=(0,a.getItemSubTitle)(r),U=(0,a.getFormatMarketTag)(r),V=(0,a.getPresentPrice)(r),q=(0,a.getDiscount)(r),F=(0,a.getOriginPrice)(r),j=(0,a.getSaleCountUnit)(r,"baopinFloor"),z=(0,a.getBuTag)(r),k=(0,i.getWxUrl)(R||b,p,h);n.push({itemName:g,subTitle:N,imageUrl:B,saleCount:P,formatMarketTag:U,formatOriginPrice:F,formatPresentPrice:V,formatSheng:q,saleCountUnit:j,bizType:c,buTag:z,movieScore:_,wishNum:O}),o.push({params:{bu:w||-999,global_id:d,stid:D||-999,index:v,label_name:u,item_id:C,item_index:m,item_type:R||b||-999,tab_id:t,tab_index:e,tab_name:f,trace:M||-999,view_type:m>5?1:0,bu_code:w||-999,supply_activity_id:S||-999,supply_choose_id:A||-999,supply_mge:JSON.stringify(l)},hasReport:!1,wxUrl:k}),m++}})),this.lxAllTabDataList[e]=o,n}return[]},computeDisplayNum:function(t){t<0&&(t=0);if(t>c)return c;var e=t%3;return e>b?t:t-e},setTabData:function(e,a){var i=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"init",o=arguments.length>3&&void 0!==arguments[3]&&arguments[3],s=this.data,c=s.moreConfig,d=s.whetherJump,b=s.allTabDataList,u=c||{},p=u.height,v=void 0===p?60:p,h=48+v,g=392,f=this.allTabDataList[a]||[],m=f.length,T=b[a]&&b[a].list||[],I=T.length,x=this.computeDisplayNum(m-I),y=this.computeDisplayNum(m-(x+I)),O=!o&&y>0||d;if(r.ptReport.recordAction(l,{type:"render",tags:{pageId:this.getPageId()}}),x>0){var _=f.slice(0,x+I),L=Math.ceil(_.length/3),D=L*g+(O?h:12);this.setData(t(t({},"allTabDataList[".concat(a,"]"),{list:_,watchMore:O}),"swiperHeightList[".concat(a,"]"),D),(function(){i.initCardObserver(),i.initBtnObserver(),i.reduceRenderPoint()}))}else"init"===n?this.setData(t(t({},"allTabDataList[".concat(a,"]"),{noData:!0}),"swiperHeightList[".concat(a,"]"),2*g+h),(function(){i.reduceRenderPoint()})):this.setData(t({},"allTabDataList[".concat(a,"].watchMore"),O),(function(){i.initBtnObserver(),i.reduceRenderPoint()}))},onClickTabBtn:function(t){var e=((t&&t.currentTarget||{}).dataset||{}).tabIndex,a=void 0===e?-1:e;if(a>=0){var i=this.tabList[a].data,r=i.tab_id,n=i.tab_index,o=this.lxTabList[a].params||{};this.lxReportFunc("MC","tabMC",o,!1),this.setData({activeTabIndex:n,activeTabId:r})}},autoSwitch:function(t){var e=(t&&t.detail||{}).current,a=void 0===e?-1:e;if(a>=0){var i=this.tabList[a].data,r=i.tab_id,n=i.tab_index;this.setData({activeTabIndex:n,activeTabId:r});var o=this.data.allTabDataList[a]||{},s=o.list,c=o.noData;s&&s.length>0||c||this.getTabDataList(r,n)}},onClickCard:function(t){var e=this,a=(t&&t.currentTarget||{}).dataset||{},i=a.tabIndex,n=void 0===i?-1:i,o=a.cardIndex,s=void 0===o?-1:o;if(n>=0&&s>=0){var c=(this.lxAllTabDataList[n]||[])[s]||{},d=c.wxUrl,b=void 0===d?"":d,l=c.params,u=void 0===l?{}:l;this.lxReportFunc("MC","cardMC",u,!0),this.pageJump(b,(function(){var t=e.data.activityId,a=e.getPageId(),i=JSON.stringify({tabIndex:n,cardIndex:s,card:c,pageId:a,activityId:t});(0,r.msgReport)({content:i,sec_category:"爆品楼层卡片跳转失败"})}))}},onClickWatchMoreBtn:function(){var t=this,e=this.data,a=e.activeTabId,i=e.activeTabIndex,n=e.whetherJump,o=e.hrefUrl,s=this.lxTabList[i].params||{},c={stid:s.stid,index:s.index,label_name:s.label_name},b=this.tabList[i].clickTimes,l=d;b>=l?n&&o?(this.lxReportFunc("MC","watchMoreMC",c,!0),this.pageJump(o,(function(){var e=t.data.activityId,i=t.getPageId(),n=JSON.stringify({activeTabId:a,pageId:i,activityId:e,hrefUrl:o});(0,r.msgReport)({content:n,sec_category:"爆品楼层查看更多跳转失败"})}))):this.lxReportFunc("MC","watchMoreMC",c,!1):(this.lxReportFunc("MC","watchMoreMC",c,!1),this.setTabData(a,i,"watchMore",b+1>l))},initLazyLoadObserver:function(){var t=this;this.lazyLoadObserver=this.createIntersectionObserver().relativeToViewport({bottom:100}),this.lazyLoadObserver.observe(".baopin-container",(function(e){e&&e.intersectionRatio>0&&(t.getTabList(),t.disconnectObserver("lazyLoadObserver"))}))},initMvObserver:function(t,e,a){this[t]&&this.disconnectObserver(t),this[t]=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this[t].observe(e,a)},initTabObserver:function(){var t=this;this.tabObserver&&this.disconnectObserver("tabObserver"),this.tabObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.tabObserver.observe(".tab-mv",(function(e){if(e&&e.intersectionRatio>0){var a=(e.dataset||{}).tabIndex,i=void 0===a?-1:a,r=t.lxTabList[i];if(r){var n=r.params,o=r.hasReport;void 0===o||o||(t.lxReportFunc("MV","tabMV",n),r.hasReport=!0),t.lxTabList.every((function(t){return!(!t||!t.hasReport)}))&&t.disconnectObserver("tabObserver")}}}))},initCardObserver:function(){var t=this;this.cardObserver&&this.disconnectObserver("cardObserver"),this.cardObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.cardObserver.observe(".baopin-card-mv",(function(e){if(e&&e.intersectionRatio>0){var a=e.dataset||{},i=a.tabIndex,r=a.cardIndex,n=t.lxAllTabDataList[i];if(n){var o=n[r];if(o){var s=o.params,c=o.hasReport;void 0===c||c||(t.lxReportFunc("MV","cardMV",s),o.hasReport=!0),t.lxAllTabDataList.every((function(t){return t&&t.every((function(t){return!(!t||!t.hasReport)}))||!1}))&&t.disconnectObserver("cardObserver")}}}}))},initBtnObserver:function(){var t=this;this.hasReportAllBtnMv||(this.btnObserver&&this.disconnectObserver("btnObserver"),this.btnObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.btnObserver.observe(".more-btn-box-mv",(function(e){if(e&&e.intersectionRatio>0){var a=(e.dataset||{}).tabIndex,i=void 0===a?-1:a,r=t.lxTabList[i];if(r){var n=r.params,o=r.hasReportBtn;if(!(void 0===o||o)&&n){var s={stid:n.stid,index:n.index,label_name:n.label_name};t.lxReportFunc("MV","watchMoreMV",s,!1),r.hasReportBtn=!0}t.hasReportAllBtnMv=t.lxTabList.every((function(t){return!(!t||!t.hasReportBtn)})),t.hasReportAllBtnMv&&t.disconnectObserver("btnObserver")}}})))},disconnectObserver:function(t){this[t]&&this[t].disconnect(),this[t]=null},pageJump:function(t,e){r.ptReport.recordAction(u,{type:"navigate",tags:{pageId:this.getPageId()}}),n.navigateTo({url:t,fail:function(){n.switchTab({url:t,fail:function(){n.hideLoading(),n.hideToast(),n.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),e&&e()}})}})},getCid:function(){if(this.cid)return this.cid;var t=this.data.lancer,e=(t&&t.getPageInfo()||{}).cid;return this.cid=e,this.cid},lxReportFunc:function(t,e,a){var i=arguments.length>3&&void 0!==arguments[3]&&arguments[3],n=this.getCid(),s=o[e],c="group";(0,r.lxReport)({type:t,cid:n,bid:s,valLab:a,category:c,options:{cid:n,category:c},tag:i,ctx:this})},getPageId:function(){if(!this.pageId){var t=this.data.lancer,e=(t&&t.getPageInfo&&t.getPageInfo()||{}).pageId;this.pageId=e}return this.pageId},reduceRenderPoint:function(){r.ptReport.reduceAction(l,{type:"render",val:1})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-baopin-floor/floor/index.js'});require("lancer-async/components/dacu-baopin-floor/floor/index.js");$gwx14_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_14 || [];
function gz$gwx14_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([[7],[3,'floorConfig']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'lancer',[[7],[3,'lancer']]]],[[8],'tabStyle',[[7],[3,'tabStyle']]]],[[8],'autoplay',[[7],[3,'autoplay']]]],[[8],'moreConfig',[[7],[3,'moreConfig']]]],[[8],'colorConfig',[[7],[3,'colorConfig']]]],[[8],'noDataStyle',[[7],[3,'noDataStyle']]]],[[8],'floorIndex',[[7],[3,'index']]]],[[8],'containerStyleConfig',[[7],[3,'containerStyleConfig']]]])
Z([3,'tpl'])
Z(z[4])
Z([[7],[3,'activityId']])
Z([[7],[3,'area']])
Z([[7],[3,'autoplay']])
Z([[7],[3,'baopinItems']])
Z([[7],[3,'colorConfig']])
Z([[7],[3,'containerStyleConfig']])
Z([[7],[3,'floorIndex']])
Z([[7],[3,'tabId']])
Z([[7],[3,'headerImage']])
Z([[7],[3,'hrefUrl']])
Z([[7],[3,'lancer']])
Z([[7],[3,'mode_id']])
Z([[7],[3,'moreConfig']])
Z([[7],[3,'noDataStyle']])
Z([[7],[3,'sameModuleIndex']])
Z([[7],[3,'scene']])
Z([[7],[3,'tabArray']])
Z([[7],[3,'tabStyle']])
Z([[7],[3,'urlExtraConfig']])
Z([[7],[3,'whetherJump']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_14=true;
var x=['./lancer-async/components/dacu-baopin-floor/index.wxml'];d_[x[0]]={}
d_[x[0]]["tpl"]=function(e,s,r,gg){
var z=gz$gwx14_XC_14_1()
var b=x[0]+':tpl'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/dacu-baopin-floor/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'floor',['activityId',6,'area',1,'autoplay',2,'baopinItems',3,'colorConfig',4,'containerStyleConfig',5,'floorIndex',6,'forceTabId',7,'headerImage',8,'hrefUrl',9,'lancer',10,'modeId',11,'moreConfig',12,'noDataStyle',13,'sameModuleIndex',14,'scene',15,'tabArray',16,'tabStyle',17,'urlExtraConfig',18,'whetherJump',19],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_14_1()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
var hQE=_v()
_(cPE,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_v()
_(lUE,tWE)
var eXE=_oz(z,4,oTE,cSE,gg)
var bYE=_gd(x[0],eXE,e_,d_)
if(bYE){
var oZE=_1z(z,3,oTE,cSE,gg) || {}
var cur_globalf=gg.f
tWE.wxXCkey=3
bYE(oZE,oZE,tWE,gg)
gg.f=cur_globalf
}
else _w(eXE,x[0],1,93)
return lUE
}
hQE.wxXCkey=2
_2z(z,1,oRE,e,s,gg,hQE,'item','index','index')
}
cPE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-baopin-floor/index.wxml'] = [$gwx14_XC_14, './lancer-async/components/dacu-baopin-floor/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-baopin-floor/index.wxml'] = $gwx14_XC_14( './lancer-async/components/dacu-baopin-floor/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-baopin-floor/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-baopin-floor/index.js";define("lancer-async/components/dacu-baopin-floor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{activityId:String,scene:{type:String,value:"config"},floorConfig:Array,containerStyleConfig:Object,tabStyle:Object,colorConfig:Object,moreConfig:Object,noDataStyle:Object,autoplay:Boolean,lancer:Object},data:{compVisible:!1},attached:function(){var t=((getCurrentPages()||[]).pop()||{}||{}).options;this.sortFloorConfig(t)},detached:function(){},methods:{sortFloorConfig:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t||{},e=o.buType,i=void 0===e?-1:e,n=o.tabId,a=o.baopinItems,c=this.data,r=c.activityId,s=c.scene,b=c.floorConfig,f=void 0===b?[]:b;f.sort((function(t,o){return t&&t.buType===i?-1:o&&o.buType===i?1:0})),f.forEach((function(t){t&&t.buType===i&&Object.assign(t,{tabId:n,scene:s,baopinItems:a}),t&&(t.activityId=r)})),this.setData({floorConfig:f,compVisible:!0})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-baopin-floor/index.js'});require("lancer-async/components/dacu-baopin-floor/index.js");$gwx14_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_15 || [];
function gz$gwx14_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'componentVisible']])
Z([[2,'&&'],[[7],[3,'displayList']],[[2,'>'],[[6],[[7],[3,'displayList']],[3,'length']],[1,0]]])
Z([[7],[3,'displayList']])
Z([3,'index'])
Z([3,'clickBubble'])
Z([a,[3,'bubbles-box '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'targetPositionIdx']],[[6],[[7],[3,'domPositionList']],[[7],[3,'index']]]],[[7],[3,'startAnimation']]],[[2,'?:'],[[7],[3,'isSmallBubble']],[1,'bounce-in-small'],[1,'bounce-in']],[1,'']]])
Z([[7],[3,'index']])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'targetPositionIdx']],[[6],[[7],[3,'domPositionList']],[[7],[3,'index']]]],[[2,'==='],[[6],[[7],[3,'domPositionList']],[[7],[3,'index']]],[[2,'-'],[[6],[[7],[3,'displayList']],[3,'length']],[1,1]]]],[[7],[3,'looping']]],[1,'transition: 0.01s;transform: scale3d(0, 0, 0);opacity: 0;'],[1,'']],[[6],[[7],[3,'bubbleStyleList']],[[6],[[7],[3,'domPositionList']],[[7],[3,'index']]]]])
Z([3,'bubbles-bg'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([[7],[3,'borderRadius']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_15=true;
var x=['./lancer-async/components/dacu-bubbles-big/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_15_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_v()
_(o2E,f3E)
if(_oz(z,1,e,s,gg)){f3E.wxVkey=1
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'style',3],[],c7E,o6E,gg)
var tAF=_mz(z,'image',['class',8,'src',1,'style',2],[],c7E,o6E,gg)
_(a0E,tAF)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,2,h5E,e,s,gg,c4E,'item','index','index')
}
f3E.wxXCkey=1
f3E.wxXCkey=3
}
o2E.wxXCkey=1
o2E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-bubbles-big/index.wxml'] = [$gwx14_XC_15, './lancer-async/components/dacu-bubbles-big/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-bubbles-big/index.wxml'] = $gwx14_XC_15( './lancer-async/components/dacu-bubbles-big/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-bubbles-big/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-bubbles-big/index.js";define("lancer-async/components/dacu-bubbles-big/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../utils/utils.js"),s=e(require("./style-utils.js"));Component({properties:{bubbleRow:{type:String,value:"single"},bubbleCount:{type:Number,value:4},bubbleIndex:{type:String,value:"1,3"},bubbleDetail:{type:Object,value:{}},bubbleSpeed:{type:Number,value:2e3},paddingTop:{type:Number,value:20},paddingBottom:{type:Number,value:20},keywords:{type:String,value:"0"},CID:{type:String,value:""},lancer:{type:Object}},data:{displayList:[],animationList:[],componentVisible:!1,maxNumInRow:4,domPositionList:[],containerStyle:"",rowStyle:"",borderRadius:"",bigBubbleStyle:"",smallBubbleStyle:"",bubbleStyleList:[],targetPositionIdx:-1,isSmallBubble:!1,startAnimation:!1,looping:!1},pageLifetimes:{show:function(){this.switch=!0,this.runLoop()},hide:function(){this.switch=!1,this.timer&&clearTimeout(this.timer),this.timer=null}},attached:function(){this.params=null,this.bubbleList=[],this.bubbleOceanParamList=[];var e=this.data,t=e.lancer,i=e.bubbleRow,r=e.bubbleDetail,n=e.paddingTop,a=e.paddingBottom,o=(t&&t.getPageInfo&&t.getPageInfo()||{}).cid,u=void 0===o?"":o;this.cid=u,Object.assign(this,(0,s.default)(i,r,n,a)),this.initBubblesList()},detached:function(){this.switch=!1,this.bubbleObserver&&this.bubbleObserver.disconnect(),this.disconnect=null,this.timer&&clearTimeout(this.timer),this.timer=null},methods:{getParams:function(){var e=this;return n(r().mark((function t(){var i,n,s,o,u,l,b,c,m,p,d,h,g;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=getApp(),!e.params){t.next=3;break}return t.abrupt("return",params);case 3:return t.next=5,(0,a.getCityId)();case 5:return n=t.sent,s=n.ci,t.next=9,(0,a.getLatAndLng)();case 9:return o=t.sent,u=o.lat,l=o.lng,b=i.globalData||{},c=b.openId,m=b.userId,p=b.sysInfo,d=(p||{}).model,h=void 0===d?"":d,g=e.data.keywords,e.params={ci:s,utm_medium:"all",version_name:0,model:h,uuid:c||"",userid:m||0,latlng:u&&l?"".concat(u,",").concat(l):"",utm_source:"",activityInfoStr:"",keywords:g},t.abrupt("return",e.params);case 17:case"end":return t.stop()}}),t)})))()},getList:function(){var e=this;return n(r().mark((function t(){var n;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getParams();case 2:return n=t.sent,t.abrupt("return",new Promise((function(t){a.wx.request({url:"".concat("https://gaea.meituan.com").concat("/mop/entry/WXMTPromotionBubblesEntry"),data:i({},n),header:{"content-type":"application/json"},method:"GET",dataType:"json",success:function(i){if(i&&i.data&&i.data.resourcesMap){e.serverTime=+new Date;try{var r=i&&i.header&&i.header.Date;e.serverTime=+new Date(r)}catch(e){}t(i.data.resourcesMap)}t({})},fail:function(){t({})},complete:function(){}})})));case 4:case"end":return t.stop()}}),t)})))()},maxToLength:function(e,t){return e?e.slice(0,t):""},initBubblesList:function(){var e=this;this.getList().then((function(i){var r=("string"==typeof i?JSON.parse(i):i).WXMTPromotionBubblesArea,n=t(r||[]);e.bubbleList=[];var a=e.serverTime;n.forEach((function(t){if(t.startTime<=a&&t.endTime>a){var i=t.materialMap&&t.materialMap.title?t.materialMap.title:"";i=e.maxToLength(i,6);var r=t.materialMap&&t.materialMap.target?t.materialMap.target:"",n=t.materialMap&&t.materialMap.imgUrl?t.materialMap.imgUrl:"",s=t.materialMap&&t.materialMap.subtitle?t.materialMap.subtitle:"",o={mainTitle:i,linkUrl:r,image:n,subTitle:s=e.maxToLength(s,7),exchange_resource_id:t.resourceId,trace_id:t.monitor&&t.monitor.eventTracking};e.bubbleList.push(o),e.bubbleOceanParamList.push({exchange_resource_id:t.resourceId,hasReport:!1})}})),e.setBubblesList()}))},setBubblesList:function(){var e=this,t=this.bubbleList.length,i=this.data,r=i.bubbleCount,n=i.bubbleRow,a=r;"single"===n&&r<4?(r=4,a=4):"double"===n&&(r<8&&(r=8),a=Math.floor(r/2)),a=Math.min(Math.max(t,4),a);var s=this.getContainerStyle(a),o=this.getRowStyle(a),u=this.getBorderRadius(),l=this.getBubbleStyle(0),b=this.getBubbleStyle(1),c=!1;t>0&&(c=!0);var m=this.bubbleList,p=new Array(t).fill(null),d=new Array(t).fill(null).map((function(t,i){return"".concat(u).concat(e.getPosition(a,i),";").concat(e.getScale(a,i),";")}));this.positionList=new Array(t).fill(0).map((function(e,t){return{idx:t}}));var h=new Array(t).fill(0).map((function(e,t){return t}));this.setData({containerStyle:s,rowStyle:o,borderRadius:u,bigBubbleStyle:l,smallBubbleStyle:b,bubbleStyleList:d,componentVisible:c,displayList:m,animationList:p,maxNumInRow:a,domPositionList:h},(function(){setTimeout((function(){e.initBubbleObserver()}),500),e.runLoop()}))},insertBubbleFunc:function(e,i){var r=this;i<0&&(i=0);var n=this.data.maxNumInRow;return new Promise((function(a){var s=Math.floor(i/n),o=n-1+s*n,u=r.positionList[e],l=r.positionList[o],b=[].concat(t(r.positionList.slice(0,i)),[u],t(r.positionList.slice(i,o)),t(r.positionList.slice(o+1,e)),t(r.positionList.slice(e+1)),[l]);r.positionList=b;var c=r.getPositionByIdx(b);r.setData({targetPositionIdx:i,domPositionList:c,isSmallBubble:(Math.floor(i/n)+i%n)%2,startAnimation:!1,looping:!0},(function(){setTimeout((function(){r.setData({startAnimation:!0},(function(){a()}))}),300)}))}))},getPositionByIdx:function(e){var t=this.data.domPositionList;return t=t.map((function(t,i){return e.findIndex((function(e){return e.idx===i}))}))},runLoop:function(){var e=this,t=this.data,i=t.bubbleRow,r=t.maxNumInRow,n=this.bubbleList.length,a=0;if("single"===i&&n>r)a=r;else{if(!("double"===this.data.bubbleRow&&n>2*r))return;a=2*r}var s=this.data,o=s.bubbleIndex,u=void 0===o?"":o,l=s.bubbleSpeed,b=void 0===l?2e3:l,c=0,m=u.split(",");m.every((function(e){return"number"==typeof Number(e)&&!isNaN(Number(e))}))&&a&&(m=m.map((function(e){return e>a?e%a==0?a:e%a:e})));var p=m.length;this.switch=!0;this.timer=setTimeout((function t(){e.insertBubbleFunc(a,m[c]-1).then((function(){e.switch&&(c=(c+1)%p,1===p&&(c=0),e.timer=setTimeout(t,b))}))}),b)},clickBubble:function(e){var t=e.currentTarget.dataset.index,i=this.bubbleList[t],r=i.linkUrl,n=void 0===r?"":r,s=i.exchange_resource_id;this.cid&&this.lxReportFunc("MC","b_group_p5lqapw8_mc",{exchange_resource_id:s,index:t},!0),n&&a.wx.navigateTo({url:n})},initBubbleObserver:function(){var e=this;this.bubbleObserver&&(this.bubbleObserver.disconnect(),this.disconnect=null),this.bubbleObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.bubbleObserver.observe(".bubbles-container >>> .bubbles-box",(function(t){if(t&&t.intersectionRatio>0){var i,r=t.dataset;if((i=r?r.index:-1)<0)return;var n=e.bubbleOceanParamList[i],a=n.exchange_resource_id;!n.hasReport&&e.cid&&(e.lxReportFunc("MV","b_group_p5lqapw8_mv",{exchange_resource_id:a,index:i}),e.bubbleOceanParamList[i].hasReport=!0);var s=!0;e.bubbleOceanParamList.map((function(e){e.hasReport||(s=!1)})),s&&(e.bubbleObserver.disconnect(),e.disconnect=null)}}))},lxReportFunc:function(e,t,i,r){var n=this.cid;(0,a.lxReport)({type:e,cid:n,bid:t,valLab:i,category:"group",options:{cid:n,category:"group"},tag:r,ctx:this})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-bubbles-big/index.js'});require("lancer-async/components/dacu-bubbles-big/index.js");$gwx14_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_16 || [];
function gz$gwx14_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'_id']])
Z([[7],[3,'aleadyButtonColor']])
Z([[7],[3,'already']])
Z([[7],[3,'alreadyLink']])
Z([[7],[3,'alreadyStatus']])
Z(z[3])
Z([[7],[3,'failLink']])
Z([[7],[3,'failure']])
Z([[7],[3,'isinit']])
Z([[7],[3,'jumpBtn']])
Z([[7],[3,'jumpClose']])
Z([[7],[3,'lancer']])
Z([[7],[3,'maxHeight']])
Z([[7],[3,'modalBgColor']])
Z([[7],[3,'modalImage']])
Z([[7],[3,'out']])
Z([[7],[3,'outLink']])
Z([[7],[3,'preview']])
Z([[7],[3,'showBtn']])
Z([[7],[3,'showTotalAmount']])
Z([[7],[3,'statusTextColor']])
Z([[7],[3,'successLink']])
Z([[7],[3,'successShow']])
Z([[7],[3,'totalAmount']])
Z([[7],[3,'unqualified']])
Z([[7],[3,'unqualifiedLink']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_16=true;
var x=['./lancer-async/components/dacu-redpacket-directly/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_16_1()
var bCF=_mz(z,'redpacket',['_id',0,'aleadyButtonColor',1,'already',1,'alreadyLink',2,'alreadyStatus',3,'alreadyTaken',4,'failTaken',5,'failure',6,'init',7,'jumpBtn',8,'jumpClose',9,'lancer',10,'maxHeight',11,'modalBgColor',12,'modalImage',13,'out',14,'outTaken',15,'preview',16,'showBtn',17,'showTotalAmount',18,'statusTextColor',19,'success',20,'successShow',21,'totalAmount',22,'unqualified',23,'unqualifiedTaken',24],[],e,s,gg)
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-redpacket-directly/index.wxml'] = [$gwx14_XC_16, './lancer-async/components/dacu-redpacket-directly/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-redpacket-directly/index.wxml'] = $gwx14_XC_16( './lancer-async/components/dacu-redpacket-directly/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-redpacket-directly/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-redpacket-directly/index.js";define("lancer-async/components/dacu-redpacket-directly/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/utils.js");Component({properties:{not_location:Boolean,preview:Boolean,closePage:Boolean,successShow:Boolean,jumpClose:Boolean,selected:Boolean,_id:String,modalImage:String,modalBgColor:String,maxHeight:Number,statusTextColor:String,already:String,alreadyLink:String,aleadyButtonColor:String,unqualified:String,out:String,failure:String,showBtn:Boolean,jumpBtn:Object,showTotalAmount:Boolean,totalAmount:Object,timeout:Number,lancer:Object,success:String,successL:Object,alreadyTaken:String,alreadyTakenL:Object,unqualifiedTaken:String,unqualifiedTakenL:Object,outTaken:String,outTakenL:Object,failTaken:String,failTakenL:Object},data:{isinit:!1,show:!1},attached:function(){var e=this;this.timer=setTimeout((function(){e.initCreated()}),this.data.timeout)},detached:function(){this.timer&&clearTimeout(this.timer)},methods:{initCreated:function(){var t=this.data,a=t.success,i=t.successL,n=t.alreadyTaken,o=t.alreadyTakenL,u=t.unqualifiedTaken,r=t.unqualifiedTakenL,l=t.outTaken,s=t.outTakenL,c=t.failTaken,d=t.failTakenL;this.setData({isinit:!0,alreadyLink:(0,e.getJumpUrl)(n,o),successLink:(0,e.getJumpUrl)(a,i),unqualifiedLink:(0,e.getJumpUrl)(u,r),outLink:(0,e.getJumpUrl)(l,s),failLink:(0,e.getJumpUrl)(c,d)})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-redpacket-directly/index.js'});require("lancer-async/components/dacu-redpacket-directly/index.js");$gwx14_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_17 || [];
function gz$gwx14_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'compVisible']])
Z([3,'comp-container'])
Z([[7],[3,'compContainerStyle']])
Z([3,'tab-container'])
Z([[7],[3,'comId']])
Z([1,true])
Z([3,'true'])
Z([a,[3,'background: '],[[6],[[7],[3,'tabConfig']],[3,'bgColor']],[3,'; top: '],[[2,'-'],[[7],[3,'navHeight']],[1,1]],[3,'px']])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'onClickTab'])
Z([3,'tab-box'])
Z([[6],[[7],[3,'item']],[3,'tab_id']])
Z(z[12])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tab_id']],[[7],[3,'activeTabId']]])
Z([[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'tabList']],[3,'length']],[1,1]]])
Z([3,'tab-card-container'])
Z([a,[3,'min-height: calc( 100vh - '],[[7],[3,'navHeight']],[3,'px - 154rpx - 108rpx ); background:'],[[7],[3,'bgColor']]])
Z([[7],[3,'showLoading']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[1,1]],[1,2]],[1,3]],[1,4]],[1,5]],[1,6]]])
Z([3,'id'])
Z([3,'discount-image-img'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/8b6a6db992575074697e397e2881a68b3890.png'])
Z([[6],[[7],[3,'noDataMap']],[[7],[3,'activeTabId']]])
Z([3,'widthFix'])
Z([3,'https://p1.meituan.net/travelcube/d5ba07b0a21ca23dd6302d4e00981a3816315.png'])
Z([3,'pageIndex'])
Z([3,'dealList'])
Z([[6],[[7],[3,'allTabDataMap']],[[7],[3,'activeTabId']]])
Z(z[27])
Z([3,'dealIndex'])
Z([3,'deal'])
Z([[7],[3,'dealList']])
Z(z[31])
Z([[2,'&&'],[[7],[3,'deal']],[[6],[[7],[3,'deal']],[3,'isLeft']]])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'deal']]],[[8],'activeTabId',[[7],[3,'activeTabId']]]],[[8],'cardText',[[7],[3,'cardText']]]],[[8],'isNewStyle',[[7],[3,'isNewStyle']]]],[[8],'priceBackground',[[7],[3,'priceBackground']]]])
Z([3,'card'])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[27])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[31])
Z([[2,'&&'],[[7],[3,'deal']],[[2,'!'],[[6],[[7],[3,'deal']],[3,'isLeft']]]])
Z(z[36])
Z(z[37])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'noMoreDataMap']],[[7],[3,'activeTabId']]],[[7],[3,'footerText']]],[[2,'!'],[[7],[3,'noDataPage']]]])
Z(z[37])
Z([3,'onClickCard'])
Z([3,'feed-card'])
Z([[7],[3,'cardIndex']])
Z([[7],[3,'isNewStyle']])
Z(z[6])
Z([[7],[3,'imageUrl']])
Z([3,'price'])
Z([3,'price-line'])
Z([[7],[3,'priceBackground']])
Z([3,'price-container'])
Z([[6],[[7],[3,'priceObj']],[3,'formatPresentPrice']])
Z([[6],[[7],[3,'priceObj']],[3,'showCounterPrice']])
Z([[6],[[7],[3,'priceObj']],[3,'formatOriginPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_17=true;
var x=['./lancer-async/components/dacu-tab-feed/index.wxml'];d_[x[0]]={}
d_[x[0]]["card"]=function(e,s,r,gg){
var z=gz$gwx14_XC_17_1()
var b=x[0]+':card'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/dacu-tab-feed/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',51,'class',1,'data-card-index',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,54,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_mz(z,'image',['lazyLoad',55,'src',1],[],e,s,gg)
_(xC,oD)
var fE=_n('view')
_rz(z,fE,'class',57,e,s,gg)
var cF=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(fE,cF)
var hG=_n('view')
_rz(z,hG,'class',60,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,61,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,62,e,s,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
if(_oz(z,63,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_17_1()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
var oFF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cHF=_mz(z,'scroll-view',['class',3,'id',1,'scrollWithAnimation',2,'scrollX',3,'style',4],[],e,s,gg)
var hIF=_v()
_(cHF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_mz(z,'view',['bindtap',10,'class',1,'data-tab-id',2,'id',3],[],oLF,cKF,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,14,oLF,cKF,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,15,oLF,cKF,gg)){bQF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=2
_2z(z,8,oJF,e,s,gg,hIF,'item','index','index')
_(oFF,cHF)
var oRF=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,18,e,s,gg)){xSF.wxVkey=1
var oTF=_v()
_(xSF,oTF)
var fUF=function(hWF,cVF,oXF,gg){
var oZF=_mz(z,'image',['class',21,'mode',1,'src',2],[],hWF,cVF,gg)
_(oXF,oZF)
return oXF
}
oTF.wxXCkey=4
_2z(z,19,fUF,e,s,gg,oTF,'item','index','id')
}
else if(_oz(z,24,e,s,gg)){xSF.wxVkey=2
var l1F=_mz(z,'image',['mode',25,'src',1],[],e,s,gg)
_(xSF,l1F)
}
else{xSF.wxVkey=3
var a2F=_v()
_(xSF,a2F)
var t3F=function(b5F,e4F,o6F,gg){
var o8F=_v()
_(o6F,o8F)
var f9F=function(hAG,c0F,oBG,gg){
var oDG=_v()
_(oBG,oDG)
if(_oz(z,35,hAG,c0F,gg)){oDG.wxVkey=1
var lEG=_v()
_(oDG,lEG)
var aFG=_oz(z,37,hAG,c0F,gg)
var tGG=_gd(x[0],aFG,e_,d_)
if(tGG){
var eHG=_1z(z,36,hAG,c0F,gg) || {}
var cur_globalf=gg.f
lEG.wxXCkey=3
tGG(eHG,eHG,lEG,gg)
gg.f=cur_globalf
}
else _w(aFG,x[0],1,2422)
}
oDG.wxXCkey=1
return oBG
}
o8F.wxXCkey=2
_2z(z,33,f9F,b5F,e4F,gg,o8F,'deal','dealIndex','dealIndex')
return o6F
}
a2F.wxXCkey=2
_2z(z,29,t3F,e,s,gg,a2F,'dealList','pageIndex','pageIndex')
var bIG=_v()
_(xSF,bIG)
var oJG=function(oLG,xKG,fMG,gg){
var hOG=_v()
_(fMG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_v()
_(lSG,tUG)
if(_oz(z,46,oRG,cQG,gg)){tUG.wxVkey=1
var eVG=_v()
_(tUG,eVG)
var bWG=_oz(z,48,oRG,cQG,gg)
var oXG=_gd(x[0],bWG,e_,d_)
if(oXG){
var xYG=_1z(z,47,oRG,cQG,gg) || {}
var cur_globalf=gg.f
eVG.wxXCkey=3
oXG(xYG,xYG,eVG,gg)
gg.f=cur_globalf
}
else _w(bWG,x[0],1,3021)
}
tUG.wxXCkey=1
return lSG
}
hOG.wxXCkey=2
_2z(z,44,oPG,oLG,xKG,gg,hOG,'deal','dealIndex','dealIndex')
return fMG
}
bIG.wxXCkey=2
_2z(z,40,oJG,e,s,gg,bIG,'dealList','pageIndex','pageIndex')
}
xSF.wxXCkey=1
xSF.wxXCkey=3
xSF.wxXCkey=3
_(oFF,oRF)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,49,e,s,gg)){fGF.wxVkey=1
}
fGF.wxXCkey=1
_(xEF,oFF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-tab-feed/index.wxml'] = [$gwx14_XC_17, './lancer-async/components/dacu-tab-feed/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-tab-feed/index.wxml'] = $gwx14_XC_17( './lancer-async/components/dacu-tab-feed/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-tab-feed/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-tab-feed/index.js";define("lancer-async/components/dacu-tab-feed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../utils/performance.js"),r=require("../../utils/bu-venue.js"),o=require("../../utils/url-format.js"),n=require("../../utils/utils.js"),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),c="https://p0.meituan.net/travelcube/ab2cc349839b73d06402bd9f1723881f7922.png",l={tabMC:"b_cube_72601az1_mc",tabMV:"b_cube_72601az1_mv",cardMC:"b_cube_g08m8adz_mc",cardMV:"b_cube_g08m8adz_mv",compMV:"b_rqjh1zhx",compMC:"b_4zoc3wyf"};Component({properties:{lancer:Object,urlExtraConfig:Object,lancerName:{type:String,value:"lancer-component-mtpt-tab-feed-v1"},dataProps:{type:Object,value:{jumpDirectly:Boolean,isNewStyle:Boolean,containerBgDirection:String,containerBgStartColor:String,containerBgEndColor:String,cardBgDirection:String,cardBgStartColor:String,cardBgEndColor:String,ratingColor:String,priceBackground:String,currentPriceColor:String,originalPriceColor:String,bgColor:String,footerText:{type:String,value:""},activityId:String,isForcePositions:Boolean,forceLinglongPositions:String,entryKey:String,moduleKey:String,douDiColor:{type:String,value:"#ffffff"},specialTabConfig:Object,tabConfig:Object,fixedID:String,cardText:String,isGuessYourLike:Boolean,addressSwitchCommunication:Boolean,comId:String,eventSwitchRefresh:Boolean,controlNav:Number,defaultShowNav:Boolean,specialBenefitConfig:{type:Object,value:{}}}}},data:{navHeight:64,compVisible:!0,activeTabId:"",allTabDataMap:{},noMoreDataMap:{},compContainerStyle:"",tabDefaultHeight:0,lastStayLocationMap:{},tabSticky:!1,noDataPage:!1,showLoading:!1,noDataMap:{}},attached:function(){var t=this;this.lxTabMap={},this.lxAllTabDataMap={},this.setData(e({},this.properties.dataProps)),this.options=(0,n.getPageOptions)(),this.loadMoreListen=this.loadMore.bind(this),(this.data.lancer||{}).event.on("PAGE_REACH_BOTTOM",this.loadMoreListen),this.tabPromise=null,this.getTabListCb=new Promise((function(a){t.tabPromise=a})),i.lancerPerformance.setAttachedTag()},detached:function(){var t=this;(this.data.lancer||{}).event.off("PAGE_REACH_BOTTOM",this.loadMoreListen),["tabStickyObserver","lazyLoadObserver","tabObserver","cardObserver"].forEach((function(a){t.disconnectObserver(a)})),["clickTabTimer","clickCardTimer","loadMoreTimer"].forEach((function(a){t.clearTimer(a)}))},ready:function(){this.initLazyLoadObserver()},methods:{getTabList:function(){var t=this,a=this.data.activityId,e=(this.options||{}).uuid,o={activityId:a,scene:"FeedPromotionTabList","bizData[tabStyle]":"feed","extend[priceMask]":!0};e&&(o.uuid=e),this.setData({showLoading:!0}),(0,r.getVenueData)(o).then((function(a){if(a&&a.data){var e=a.data,r=e.code,o=e.data;if(0===r&&o&&o.length>0){var n=[],s={},l=0,d="",b=[],u={},h={};o.forEach((function(a){var e=a||{},i=e.buId,r=e.bizData,o=e.frontConfig,c=r||{},p=c.PROMOTION_TAB_NAME,g=c.supplyActivityId,f=c.supplyTags,v=(o||{}).subtitle;if(i&&p){0===l&&(d=i);var T={tab_id:i,tab_index:l,tab_name:p,subtitle:v};n.push(T),b.push(f),t.lxTabMap[i]={valLab:{bu_code:i,tab_title:p,supply_activity_id:g,supply_choose_id:f,biz_type:a.biz,tab_index:l},hasReport:!1,globalId:"",offset:0,totalNum:0},u[i]=[],t.lxAllTabDataMap[i]=[],h[i]=!1,s[i]=!1,l++}}));var p=t.properties.isNewStyle?"background: linear-gradient(to ".concat(t.properties.containerBgDirection,", ").concat(t.properties.containerBgStartColor,", ").concat(t.properties.containerBgEndColor,"),"):"";t.tabPromise(b);var g=Date.now();return void t.setData({tabList:n,activeTabId:d,allTabDataMap:u,noMoreDataMap:s,noDataMap:h,compVisible:n.length>0,compContainerStyle:p,priceBackground:t.properties.isNewStyle?t.data.priceBackground:c},(function(){t.getTabDataDetail(d,0,""),t.setNavBarHeight(),t.initTabObserver();var a=Date.now();i.lancerPerformance.setModuleFmp({name:"lancer-dacu-tab-feed",time:a,request:{setDataStart:g,setData:a}})}))}}t.setData({compVisible:!1,showLoading:!1})})).catch((function(){t.setData({showLoading:!1})}))},getTabDataDetail:function(t,a,i){var o=this,n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};if(this.data.allTabDataMap[t]&&this.data.allTabDataMap[t][a]){var s=this.data.allTabDataMap[t][a];this.setTabData(t,a,s,n)}else{var c=this.data.activityId,l=this.options||{},d=l.uuid,b=this.data.isForcePositions?{entryKey:this.data.entryKey||"",moduleKey:this.data.moduleKey||"",forceLinglongPositions:this.data.forceLinglongPositions||""}:{},u=e({activityId:c,scene:"FeedActivityArea",offset:a,globalId:i,"bizData[requestTargetIdList]":t,"bizData[isPaging]":"true","extend[priceMask]":!0},b);d&&(u.uuid=d),0===a&&this.setData({showLoading:!0}),(0,r.getVenueData)(u).then((function(e){if(e&&e.data){var i=e.data,r=i.code,s=i.data;if(0===r&&s&&s[0]){var c=o.formatTabData(t,s[0]).pageList;return void o.setTabData(t,a,c,n)}}o.setTabData(t,a,[])})).catch((function(){o.setData({showLoading:!1})}))}},formatTabData:function(t,a){var e=this,i=t,n=a.biz,s=a.globalId,c=a.itemResponseList,l=(this.data.urlExtraConfig||{}).mtMallGSource,d=this.lxTabMap[i];d.globalId=s;var b=d.valLab,u=d.totalNum,h=b||{},p=h.tab_name,g=h.tab_index,f=u||0,v=[];return c&&c.length>0?(c.forEach((function(t){if(t){t.biz||(t.biz=n);var a=t.mge,c=t.iUrl,b=t.extension,u=t.buVenueBuried,h=b||{},T=h.wishNum,m=h.movieScore,y=u||{},D=y.trace,M=y.itemId,S=y.itemType,O=y.buCode,C=y.supplyActivityId,I=y.supplyTags,x=(0,r.formatCardImgUrl)(t.imageUrl,348,260),L=(0,r.getItemSubTitle)(t),_=(0,r.getSpecialDesc)(t),w=(0,r.getFeedPrice)(t),P=(0,r.getOriginPrice)(t),k=(0,r.getBuTag)(t,e.data.isNewStyle),B=(0,r.getSubBuTag)(t,e.data.isNewStyle),R=(0,r.getScoreSaleCount)(t),A=(0,o.getWxUrl)(S,c,l),z={itemName:(0,r.getItemName)(t),subTitle:L,shangouPromotion:_,imageUrl:x,priceObj:{formatOriginPrice:P,formatPresentPrice:w,showCounterPrice:(0,r.getShowCounterPrice)(t)},bizType:n,buTag:k,subBuTag:B,movieScore:m,wishNum:T,cardIndex:f,scoreSaleCount:R,isLeft:f%2==0};v.push(z),e.lxAllTabDataMap[i].push({valLab:{bu:O||-999,global_id:s,item_id:M,item_index:f,item_type:S,tab_id:i,tab_index:g,tab_name:p,trace:D||-999,view_type:1,bu_code:O||-999,supply_activity_id:C||-999,supply_choose_id:I||-999,supply_mge:JSON.stringify(a)},hasReport:!1,wxUrl:A}),f++,d.totalNum++}})),{pageList:v}):{pageList:[]}},setTabData:function(t,i,r){var o=this,n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:function(){};0!==i||r&&0!==r.length?this.setData({allTabDataMap:e(e({},this.data.allTabDataMap),{},a({},t,e(e({},this.data.allTabDataMap[t]),{},a({},i,r)))),noMoreDataMap:e(e({},this.data.noMoreDataMap),{},a({},t,i>0&&(!r||0===r.length))),showLoading:!1},(function(){o.lxTabMap[t].offset=i,n(),o.initCardObserver()})):this.setData({showLoading:!1,noDataMap:e(e({},this.data.noDataMap),{},a({},t,!0))})},onClickTab:function(a){var e=this;if(!this.clickTabTimer){this.clickTabTimer=setTimeout((function(){e.clearTimer("clickTabTimer")}),300);var i=((a&&a.currentTarget||{}).dataset||{}).tabId,r=this.data,o=r.activeTabId,n=r.allTabDataMap,c=!(n&&n[i]&&0!==n[i].length);if(i!==o){if(c&&this.setData({showLoading:!0}),this.data.tabSticky){var l=this.createSelectorQuery();l.select(".tab-feed-sticky-line").boundingClientRect(),l.selectViewport().scrollOffset(),l.exec((function(a){var r=t(a,2),n=(r[0],r[1]),l=n&&n.scrollTop||0,d=e.data.lastStayLocationMap[i];c?s.pageScrollTo({scrollTop:d,duration:30,complete:function(){e.clickTabCb(o,i,c,0===l?e.data.tabDefaultHeight:l)}}):e.clickTabCb(o,i,c,0===l?e.data.tabDefaultHeight:l,d)}))}else c?s.pageScrollTo({scrollTop:this.data.tabDefaultHeight,duration:30,complete:function(){e.clickTabCb(o,i,c,e.data.tabDefaultHeight)}}):this.clickTabCb(o,i,c,this.data.tabDefaultHeight,this.data.tabDefaultHeight);var d=(this.lxTabMap&&this.lxTabMap[i]||{}).valLab;d&&this.lxReportFunc("MC","tabMC",d,!1)}}},clickTabCb:function(t,i,r,o,n){var c=this;this.setData({activeTabId:i,lastStayLocationMap:e(e({},this.data.lastStayLocationMap),{},a({},t,o))},(function(){r?c.getTabDataDetail(i,0,"",(function(){})):n&&s.pageScrollTo({scrollTop:n,duration:30})}))},onClickCard:function(t){var a=this;if(!this.clickCardTimer){this.clickCardTimer=setTimeout((function(){a.clearTimer("clickCardTimer")}),300);var e=((t&&t.currentTarget||{}).dataset||{}).cardIndex,i=void 0===e?-1:e,r=this.data.activeTabId,o=(this.lxAllTabDataMap&&this.lxAllTabDataMap[r]||[])[i];if(o){var s=o.valLab,c=o.wxUrl;this.lxReportFunc("MC","cardMC",s,!0),this.pageJump(c,(function(){var t=a.data.activityId,e=a.getPageId(),i=JSON.stringify({card:o,pageId:e,activityId:t});(0,n.msgReport)({content:i,sec_category:"大促feed流卡片跳转失败"})}))}}},loadMore:function(){var t=this;if(!this.loadMoreTimer){this.loadMoreTimer=setTimeout((function(){t.clearTimer("loadMoreTimer")}),600);var a=this.data,e=a.activeTabId,i=a.noMoreDataMap,r=a.allTabDataMap,o=this.lxTabMap&&this.lxTabMap[e],n=r&&r[e]&&0!==r[e].length,s=i&&i[e];if(o&&n&&!s){var c=o.globalId,l=o.offset;this.getTabDataDetail(e,l+1,c)}}},initLazyLoadObserver:function(){var t=this;this.lazyLoadObserver=this.createIntersectionObserver().relativeToViewport({bottom:50}),this.lazyLoadObserver.observe(".comp-container",(function(a){a&&a.intersectionRatio>0&&(t.getTabList(),t.getTabListCb.then((function(a){t.lxReportFunc("MV","compMV",{supply_choose_id:a})})),t.disconnectObserver("lazyLoadObserver"))}))},initTabObserver:function(){var t=this;this.tabObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.tabObserver.observe(".tab-box",(function(a){if(a&&a.intersectionRatio>0){var e=(a.dataset||{}).tabId;if(e&&t.lxTabMap){var i=t.lxTabMap[e]||{},r=i.hasReport,o=void 0===r||r,n=i.valLab;o||(i.hasReport=!0,t.lxReportFunc("MV","tabMV",n)),(Object.keys(t.lxTabMap)||[]).every((function(a){return t.lxTabMap[a]&&t.lxTabMap[a].hasReport}))&&t.disconnectObserver("tabObserver")}}}))},initCardObserver:function(){var t=this;this.cardObserver&&this.disconnectObserver(this.cardObserver),this.cardObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.cardObserver.observe(".feed-card",(function(a){if(a&&a.intersectionRatio>0){var e=(a.dataset||{}).cardIndex,i=void 0===e?-1:e;if(i>-1&&t.lxAllTabDataMap){var r=t.data.activeTabId,o=t.lxAllTabDataMap[r]||[],n=o&&o[i]||{},s=n.hasReport,c=void 0===s||s,l=n.valLab;c||(o.length-i<=4&&t.loadMore(),n.hasReport=!0,t.lxReportFunc("MV","cardMV",l)),o.every((function(t){return t&&t.hasReport}))&&t.disconnectObserver("cardObserver")}}}))},initTabStickyObserver:function(){var t=this,a=getApp(),e=a.globalData.sysInfo&&a.globalData.sysInfo.windowHeight||s.getSystemInfoSync().windowHeight;this.tabStickyObserver=this.createIntersectionObserver().relativeToViewport({top:1e9,bottom:this.data.navHeight+5-e}),this.tabStickyObserver.observe(".tab-feed-sticky-line",(function(a){a.intersectionRatio>0?t.setData({tabSticky:!0}):t.setData({tabSticky:!1})}))},setNavBarHeight:function(){var a=this,e=getApp().globalData&&getApp().globalData.sysInfo||s.getSystemInfoSync()||{},i=e.statusBarHeight,r=e.system;void 0===i&&(i=20);var o=i+(r&&r.includes("iOS")?44:48),n=0,c={};setTimeout((function(){var e=a.createSelectorQuery();e.select(".tab-feed-sticky-line").boundingClientRect(),e.selectViewport().scrollOffset(),e.exec((function(e){var i=t(e,2),r=i[0],s=i[1],l=r||{},d=l.top,b=void 0===d?0:d,u=l.height,h=void 0===u?5.5:u,p=a.data.tabList,g=s&&s.scrollTop||0;n=g+b-o+h,p.forEach((function(t){c[t.tab_id]=n})),a.setData({tabDefaultHeight:n,lastStayLocationMap:c})}))}),500),this.setData({navHeight:o},(function(){a.initTabStickyObserver()}))},disconnectObserver:function(t){this[t]&&this[t].disconnect(),this[t]=null},clearTimer:function(t){this[t]&&clearTimeout(this[t]),this[t]=null},pageJump:function(t,a){s.navigateTo({url:t,fail:function(){s.switchTab({url:t,fail:function(){s.hideLoading(),s.hideToast(),s.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),a&&a()}})}})},getCid:function(){if(this.cid)return this.cid;var t=this.data.lancer,a=(t&&t.getPageInfo()||{}).cid;return this.cid=a,this.cid},lxReportFunc:function(t,a,e){var i=arguments.length>3&&void 0!==arguments[3]&&arguments[3],r=this.getCid(),o=l[a],s="cube";(0,n.lxReport)({type:t,cid:r,bid:o,valLab:e,category:s,options:{cid:r,category:s},tag:i,ctx:this})},getPageId:function(){if(!this.pageId){var t=this.data.lancer,a=(t&&t.getPageInfo&&t.getPageInfo()||{}).pageId;this.pageId=a}return this.pageId}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-tab-feed/index.js'});require("lancer-async/components/dacu-tab-feed/index.js");$gwx14_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_18 || [];
function gz$gwx14_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'slide-tab'])
Z([[2,'==='],[[7],[3,'status']],[1,'done']])
Z([3,'tejia__hd__img'])
Z([3,'widthFix'])
Z([[7],[3,'headImg']])
Z([3,'height: auto'])
Z(z[1])
Z([[7],[3,'isautoplay']])
Z([3,'autoSwitch'])
Z([3,'slide-tab__content__wrap'])
Z([[7],[3,'current']])
Z([1,500])
Z([1,false])
Z([1,10000])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'rpx']])
Z([3,'index'])
Z([3,'cardlist'])
Z([[7],[3,'elements']])
Z(z[15])
Z([3,'idx'])
Z([3,'card'])
Z([[7],[3,'cardlist']])
Z([3,'itemId'])
Z([3,'clickCard'])
Z([3,'_div card'])
Z([[7],[3,'idx']])
Z([[7],[3,'card']])
Z([a,[3,'margin-left:'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'idx']],[1,3]],[1,0]],[1,0],[1,12]],z[14][3]])
Z([3,'card-image'])
Z([3,'_card-image card-image'])
Z([[6],[[7],[3,'card']],[3,'imageUrl']])
Z([3,'_div card-tag'])
Z([a,[3,'background: '],[[2,'?:'],[[6],[[6],[[7],[3,'card']],[3,'tagText']],[1,1]],[1,'#00000080'],[1,'unset']]])
Z([[6],[[6],[[7],[3,'card']],[3,'tagText']],[1,0]])
Z([[6],[[6],[[7],[3,'card']],[3,'tagText']],[1,1]])
Z([[6],[[7],[3,'card']],[3,'showCounterPrice']])
Z([[2,'==='],[[7],[3,'status']],[1,'init']])
Z([[2,'==='],[[7],[3,'status']],[1,'empty']])
Z([[2,'>'],[[6],[[7],[3,'elements']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_18=true;
var x=['./lancer-async/components/dacu-tejia/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_18_1()
var f1G=_n('view')
_rz(z,f1G,'class',0,e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,1,e,s,gg)){c2G.wxVkey=1
var l7G=_mz(z,'image',['class',2,'mode',1,'src',2,'style',3],[],e,s,gg)
_(c2G,l7G)
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,6,e,s,gg)){h3G.wxVkey=1
var a8G=_mz(z,'swiper',['autoplay',7,'bindchange',1,'class',2,'current',3,'duration',4,'indicatorDots',5,'interval',6,'style',7],[],e,s,gg)
var t9G=_v()
_(a8G,t9G)
var e0G=function(oBH,bAH,xCH,gg){
var fEH=_v()
_(xCH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_mz(z,'view',['bindtap',23,'class',1,'data-index',2,'data-param',3,'style',4],[],oHH,hGH,gg)
var tMH=_n('view')
_rz(z,tMH,'class',28,oHH,hGH,gg)
var eNH=_mz(z,'image',['class',29,'src',1],[],oHH,hGH,gg)
_(tMH,eNH)
var bOH=_mz(z,'view',['class',31,'style',1],[],oHH,hGH,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,33,oHH,hGH,gg)){oPH.wxVkey=1
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,34,oHH,hGH,gg)){xQH.wxVkey=1
}
oPH.wxXCkey=1
xQH.wxXCkey=1
_(tMH,bOH)
_(lKH,tMH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,35,oHH,hGH,gg)){aLH.wxVkey=1
}
aLH.wxXCkey=1
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=4
_2z(z,21,cFH,oBH,bAH,gg,fEH,'card','idx','itemId')
return xCH
}
t9G.wxXCkey=4
_2z(z,17,e0G,e,s,gg,t9G,'cardlist','index','index')
_(h3G,a8G)
}
var o4G=_v()
_(f1G,o4G)
if(_oz(z,36,e,s,gg)){o4G.wxVkey=1
}
var c5G=_v()
_(f1G,c5G)
if(_oz(z,37,e,s,gg)){c5G.wxVkey=1
}
var o6G=_v()
_(f1G,o6G)
if(_oz(z,38,e,s,gg)){o6G.wxVkey=1
}
c2G.wxXCkey=1
c2G.wxXCkey=3
h3G.wxXCkey=1
h3G.wxXCkey=3
o4G.wxXCkey=1
c5G.wxXCkey=1
o6G.wxXCkey=1
_(r,f1G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/dacu-tejia/index.wxml'] = [$gwx14_XC_18, './lancer-async/components/dacu-tejia/index.wxml'];else __wxAppCode__['lancer-async/components/dacu-tejia/index.wxml'] = $gwx14_XC_18( './lancer-async/components/dacu-tejia/index.wxml' );
	;__wxRoute = "lancer-async/components/dacu-tejia/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/dacu-tejia/index.js";define("lancer-async/components/dacu-tejia/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),n=require("../../../utils/find-page.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),u=require("../../utils/url-format.js").getWxUrl,s=require("../../utils/utils.js").msgReport,c=require("../../utils/bu-venue.js"),d=c.formatCardImgUrl,l=c.getParams,m=c.getVenueData,h=c.getDistance,p=c.getDeliveryTime;Component({properties:{activityId:{type:String,value:""},tabId:{type:String,value:""},maxLength:{type:Number,value:10},headImg:{type:String,value:"https://p0.meituan.net/travelcube/75d3daea6eae9e03386ae441f14da6ff63395.png"},background:{type:String,value:"green"},autoplay:{type:Boolean,value:!1},eventTracking:{type:Object,value:{cid:"",bidMC:"b_group_ekvllepp_mc",bidMV:"b_group_ekvllepp_mv"}}},data:{elements:[],status:"init",current:0,left:0,swiperHeight:280,isautoplay:!1},pageLifetimes:{show:function(){this.setData({isautoplay:this.data.autoplay})},hide:function(){this.setData({isautoplay:!1})}},attached:function(){var e=this.data,t=e.eventTracking,i=e.activityId,a=e.tabId;this.extraParams={scene:"TeJiaActivityArea",clientVersion:"11.10.206",traceid:"0","bizData[requestTargetIdList]":a,startid:0,length:100,activityId:i},this.initParams(),this.setData({isautoplay:this.data.autoplay}),this.cid=t&&t.cid,this.bidMC=t&&t.bidMC,this.bidMV=t&&t.bidMV,this.reportSwiperIdx=[]},detached:function(){this.observer&&this.observer.disconnect()},ready:function(){var e=this;this.observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:50}),this.observer.observe(".slide-tab",(function(){e.didShow?e.observer.disconnect():(e.buVenue(),e.didShow=!0)}))},methods:{buVenue:function(){var e=this;return a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.param){t.next=3;break}return t.next=3,e.initParams();case 3:m(e.extraParams).then((function(t){if(t&&t.data){var i=t.data,a=i.data,r=i.code,n=i.msg;if(a&&a.length>0){var o=a[0].itemResponseList,u=void 0===o?[]:o;if(u.length<3)return void e.setData({status:"empty"});4===u.length&&(u=u.slice(0,3));var c=u.map((function(t){return{itemName:t.itemName,counterPrice:t.counterPrice,promotionPrice:t.promotionPrice,imageUrl:e.dealImg(t.imageUrl),tagText:e.tagText(t),merchantName:e.merchantName(t),showCounterPrice:e.showCounterPrice(t),formatCounterPrice:Math.ceil(10*t.counterPrice)/10,buVenueBuried:t.buVenueBuried,iUrl:t.iUrl}}));e.globalId=a[0].globalId,e.len=+(c.length/6).toFixed(),e.len>e.data.maxLength&&(e.len=e.data.maxLength);for(var d=[],l=0;l<e.len;l++){var m=c.slice(6*l,6*l+6);d.push(m)}var h=e.getSwiperHeight(d);e.setData({elements:d,status:"done",swiperHeight:h},(function(){e.data.elements[0].forEach((function(t,i){e.moduleView(e.buried(t.buVenueBuried,i),e.bidMV)})),e.reportSwiperIdx.push(0)}))}else 0!==r&&s({sec_category:"buVenueV2接口异常",content:"特价组件模块下的请求参数 ".concat(JSON.stringify(e.param),"，错误信息").concat(n),level:"info"},!0),e.setData({status:"empty",swiperHeight:0})}else e.setData({status:"empty"})}));case 4:case"end":return t.stop()}}),t)})))()},autoSwitch:function(e){var t=this,i=e.detail,a=i.current;i.source&&(this.setData({current:a}),this.reportSwiperIdx.includes(a)||(this.data.elements[a].forEach((function(e,i){t.moduleView(t.buried(e.buVenueBuried,i),t.bidMV,a)})),this.reportSwiperIdx.push(a)))},getSwiperHeight:function(e){return 0===e.length?0:1===e.length&&e[0].length<4?352:688},dealImg:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return d(e,204,212)},tagText:function(e){var t=p(e),i=h(e),a={daocan:["到店吃",e.discountTag],food:["点外卖",t],super_market:["点外卖",e.discountTag],youxuan:["站点自提",i],maicai:["自营",t],tuanhaohuo:["快递到家",i],menpiao:["景点"],zhusu:["订酒店",e.extension&&e.extension.saleInfo],maoyan:["看电影",e.extension&&e.extension.movieScore]}[e.biz];return a?a.filter(Boolean):["",i]},merchantName:function(e){var t="";switch(e.biz){case"zhusu":t=e.extension.areaInfo;break;case"maoyan":t=e.extension.movieCelebritiesNames;break;case"youxuan":t="站点自提";break;case"maicai":t="美团自营";break;case"tuanhaohuo":t="团好货";break;default:t=e.merchantName}return t},showCounterPrice:function(e){if("maicai"===e.biz||"youxuan"===e.biz)return"";var t=e.promotionPrice,i=e.counterPrice,a=String(t).length,r=String(Math.floor(i)).length;return!(i<=t)&&(!(a>5)&&!(r+a>7))},counterPrice:function(e){var t=e.counterPrice;return"¥".concat(Math.ceil(10*t)/10)},moduleClick:function(e,t){var i=this.cid;r.lxSDK.moduleClick(t,e,{cid:i,category:"group"})},moduleView:function(e,t){var i=this.cid;r.lxSDK.moduleView(t,e,{cid:i,category:"group"})},setTagWithCtx:function(i,a){var o=this.cid,u=(0,n.findPage)(this);r.lxSDK.setTagWithCtx(u,"group",e({},o,t(t({},i),{},{bid:a})))},clickCard:function(e){var t=e.currentTarget.dataset||{},i=t.param,a=t.index,r=void 0===a?0:a,n=i||{},o=n.iUrl,u=n.buVenueBuried;this.goJump(u.itemType,o),this.setTagWithCtx(this.buried(u,r),this.bidMC),this.moduleClick(this.buried(u,r),this.bidMC)},goJump:function(e,t){if("mmp"===getApp().Lancer.platform){var i=t;0===t.indexOf("http")&&(i="imeituan://www.meituan.com/web?url=".concat(decodeURIComponent(t))),o.openLink({url:i})}else{var a;a=0===t.indexOf("http")?"/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(t)):u(e,t),console.log("url",a),o.navigateTo({url:a})}},initParams:function(){var e=this;return a(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l(e.extraParams);case 2:e.param=t.sent;case 3:case"end":return t.stop()}}),t)})))()},buried:function(e,t){return{index:0,label_name:"特价模块",item_index:this.data.current,sub_index:t,global_id:this.globalId||-999,item_tag:e&&e.tags||-999,stid:e&&e.stid||-999,trace:e&&e.trace||-999,item_type:e&&e.itemType||-999,item_id:e&&e.itemId||-999,bu:e&&e.buCode||-999,tab_id:this.data.tabId,tab_index:0,tab_name:"特价模块",view_type:0}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/dacu-tejia/index.js'});require("lancer-async/components/dacu-tejia/index.js");$gwx14_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_19 || [];
function gz$gwx14_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_19=true;
var x=['./lancer-async/components/daily-earn-coin-browse-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_19_1()
var fSH=_v()
_(r,fSH)
if(_oz(z,0,e,s,gg)){fSH.wxVkey=1
}
fSH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/daily-earn-coin-browse-task/index.wxml'] = [$gwx14_XC_19, './lancer-async/components/daily-earn-coin-browse-task/index.wxml'];else __wxAppCode__['lancer-async/components/daily-earn-coin-browse-task/index.wxml'] = $gwx14_XC_19( './lancer-async/components/daily-earn-coin-browse-task/index.wxml' );
	;__wxRoute = "lancer-async/components/daily-earn-coin-browse-task/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/daily-earn-coin-browse-task/index.js";define("lancer-async/components/daily-earn-coin-browse-task/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),s=require("../../../npm/@mtfe/wx-rc-finger/dist/finger.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,i={base64:require("../../../npm/crypto-js/enc-base64.js"),utf8:require("../../../npm/crypto-js/enc-utf8.js")},r=getApp();Component({properties:{marginTop:{type:Number,value:0},lancer:{type:Object}},data:{staySeconds:20,hasComplete:!1,hasAward:!1,totalHeight:64,show:!1,awardCount:""},attached:function(){r.login(),this.pureData={isShow:!0,taskIdKey:"",taskRuleIdKey:"",riskForm:"",awardCount:0,ruleConfig:{staySeconds:20}}},detached:function(){clearTimeout(this.pureData.timeoutIdCountDown)},pageLifetimes:{show:function(){this.pureData.isShow=!0},hide:function(){this.pureData.isShow=!1}},ready:function(){var e=r.pointCenterTaskInfo||{},a=e.taskIdKey,s=e.taskRuleIdKey;if(a&&s){this.pureData=t(t({},this.pureData),r.pointCenterTaskInfo);try{this.pureData.ruleConfig=JSON.parse(this.pureData.ruleConfig)}catch(t){}delete r.pointCenterTaskInfo,this.getBaseURL(),this.init()}},methods:{getBaseURL:function(){var t=e.apiSDK&&e.apiSDK.config&&"test"===e.apiSDK.config.env;this.baseUrl=t?"https://mf.travel.test.meituan.com":"https://cube.meituan.com"},init:function(){this.getNavBarHeight(),this.getUserTask()},getNavBarHeight:function(){var t=this;a.getSystemInfo({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.system||"",s=e.statusBarHeight;void 0===s&&(s=20);var o=a.includes("iOS"),i=o?44:48,r=Number(t.data.marginTop),n=s+i+r;t.setData({totalHeight:n})}})},getUserTask:function(){var e=this,a=r.globalData,s=a.uuid,i=a.token,n=a.userId,u=a.cityId,d=this.pureData.taskIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/getUserTasks"),data:{uuid:s,cityId:u,userId:n,inviter:"",inviterTaskIdKey:"",userType:"MEI_TUAN",sourceType:"MEI_TUAN",taskIdKeys:[d],mini_program_token:i},method:"POST",header:{"content-type":"application/json"},useSign:!0,success:function(a){if(a&&a.data&&200===a.statusCode){var s=a.data,o=s.code,i=s.data;if(0===o&&i&&i.length>0){var r=i[0].taskRuleVos;if(r&&r.length>0){for(var n=!1,u=0;u<r.length;u++){var d=r[u];if(["INIT","GOING"].includes(d.status)){d.ruleConfig&&(d.ruleConfig=JSON.parse(d.ruleConfig));var c=d.number,p=d.taskRuleIdKey,h=d.ruleConfig;if(p){n=!0,e.pureData=t(t({},e.pureData),{},{number:c,taskRuleIdKey:p,ruleConfig:h});break}}}n&&e.startUserTask()}}}},fail:function(){e.showToastMethod("任务开始失败")}})},startUserTask:function(){var e=this;s.g((function(a){var s=r.globalData,i=s.uuid,n=s.appid,u=s.token,d=s.userId,c=s.cityId,p=s.openId,h=s.openIdCipher,l=e.pureData,f=l.number,k=l.ruleConfig,g=l.taskIdKey,m=l.taskRuleIdKey,I=e.toBase64(JSON.stringify({uuid:i,ip:"",partner:0,platform:13,userid:d,openid:p,expoId:h,appletsFingerprint:a,wechatFingerprint:a,wxRiskLevel:JSON.stringify({appid:n,openid:p,mchid:"1399386702"})}));e.pureData.riskForm=I,o.request({url:"".concat(e.baseUrl).concat("/topcube/api/toc/task/startUserTask"),method:"POST",data:{userId:d,uuid:i,cityId:c,riskForm:I,taskIdKey:g,taskRuleIdKey:m,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:u},useSign:!0,success:function(a){if(a&&200===a.statusCode&&a.data){var s=a.data,o=s.code,i=s.taskNo,r=s.actionNo,n=s.taskRuleNo,u=s.msg;if(0===o){var d=20;k&&!isNaN(k.staySeconds)&&(d=Number(k.staySeconds)),e.pureData=t(t({},e.pureData),{},{taskNo:i,actionNo:r,taskRuleNo:n}),e.setData({show:!0,staySeconds:d,awardCount:"".concat(f,"金币")},(function(){e.countDown()}))}else e.showToastMethod(u||"任务开始失败")}else e.showToastMethod("任务开始失败")},fail:function(){e.showToastMethod("任务开始失败")}})}))},updateUserTask:function(){var t=this,e=r.globalData,a=e.uuid,s=e.token,i=e.userId,n=e.cityId;if(s){var u=this.pureData,d=u.taskNo,c=u.actionNo,p=u.riskForm,h=u.taskIdKey,l=u.taskRuleNo,f=u.taskRuleIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/updateUserTask"),method:"POST",data:{uuid:a,userId:i,cityId:n,taskNo:d,actionNo:c,riskForm:p,taskIdKey:h,taskRuleNo:l,taskRuleIdKey:f,cubePageId:0,userType:"MEI_TUAN",sourceType:"MEI_TUAN",mini_program_token:s},useSign:!0,success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?t.setData({hasComplete:!0},(function(){t.getAward()})):t.showToastMethod(o||"任务完成失败")}else t.showToastMethod("任务完成失败")},fail:function(){t.showToastMethod("任务完成失败")}})}else this.showToastMethod("请先登录")},getAward:function(){var t=this,e=r.globalData,a=e.uuid,s=e.token,i=e.userId,n=e.cityId,u=this.pureData,d=u.taskNo,c=u.riskForm,p=u.taskIdKey,h=u.taskRuleNo,l=u.taskRuleIdKey;o.request({url:"".concat(this.baseUrl).concat("/topcube/api/toc/task/sendTaskPrize"),method:"POST",data:{uuid:a,userId:i,cityId:n,taskNo:d,riskForm:c,taskIdKey:p,taskRuleNo:h,taskRuleIdKey:l,cubePageId:0,userType:"MEI_TUAN",mini_program_token:s},useSign:!0,success:function(e){if(e&&200===e.statusCode&&e.data){var a=e.data,s=a.code,o=a.msg;0===s?(t.setData({hasAward:!0}),t.showToastMethod("领取成功")):t.showToastMethod(o||"领取失败")}else t.showToastMethod("领取失败")},fail:function(){t.showToastMethod("领取失败")}})},countDown:function(){var t=this;this.pureData.timeoutIdCountDown=setTimeout((function(){var e=t.data.staySeconds;0===e?t.updateUserTask():(t.pureData.isShow&&t.setData({staySeconds:e-1}),t.countDown())}),1e3)},toBase64:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=i.utf8.parse(t);return i.base64.stringify(e)},showToastMethod:function(t){a.showToast({title:t,icon:"none",duration:2e3})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/daily-earn-coin-browse-task/index.js'});require("lancer-async/components/daily-earn-coin-browse-task/index.js");$gwx14_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_20 || [];
function gz$gwx14_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'previewQrcode'])
Z([3,'container'])
Z([3,'背景图片'])
Z([3,'image'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageWithQrcode']])
Z([3,'imageError'])
Z([3,'qrcode'])
Z([[7],[3,'qrCodeUrl']])
Z(z[6])
Z([[7],[3,'decorationQRCodeUrl']])
Z([3,'display:none;'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_20=true;
var x=['./lancer-async/components/deep-sea-dimension/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_20_1()
var hUH=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oVH=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hUH,oVH)
var cWH=_mz(z,'image',['binderror',6,'class',1,'src',2],[],e,s,gg)
_(hUH,cWH)
_(r,hUH)
var oXH=_mz(z,'image',['binderror',9,'src',1,'style',2],[],e,s,gg)
_(r,oXH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/deep-sea-dimension/index.wxml'] = [$gwx14_XC_20, './lancer-async/components/deep-sea-dimension/index.wxml'];else __wxAppCode__['lancer-async/components/deep-sea-dimension/index.wxml'] = $gwx14_XC_20( './lancer-async/components/deep-sea-dimension/index.wxml' );
	;__wxRoute = "lancer-async/components/deep-sea-dimension/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/deep-sea-dimension/index.js";define("lancer-async/components/deep-sea-dimension/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{corpId:String,orgId:String,dimensionType:String,groupCode:String,bgImageWithQrcode:String,bgForUpperWX8:String,lancer:Object},data:{qrCodeUrl:"https://p0.meituan.net/travelcube/6e29b25f8a58c28387fb2e4fb9c32ec067235.png"},attached:function(){var t=this;return r(e().mark((function r(){var o,n,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getQrcode();case 2:o=e.sent,n=o.qrCodeUrl,a=o.decorationQRCodeUrl,t.setData({qrCodeUrl:n,decorationQRCodeUrl:a});case 6:case"end":return e.stop()}}),r)})))()},methods:{getQrcode:function(){var o=this;return r(e().mark((function r(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",t.request({url:"https://web.meituan.com/api/corp/liveCodeTag",data:{corpId:o.properties.corpId,orgId:+o.properties.orgId,dimensionType:+o.properties.dimensionType,dimensionCode:o.properties.groupCode}}).then((function(e){var r=(e||{}).data||{},t=r.code,o=r.data;return 0===t&&o?o:{}})).catch((function(){return{}})));case 1:case"end":return e.stop()}}),r)})))()},previewQrcode:function(){var e=this.data,r=e.decorationQRCodeUrl,o=e.qrCodeUrl,n=r||o;n&&t.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[n]})},imageError:function(){var e=this.data.qrCodeUrl,r=getApp();r.owl&&r.owl.error&&r.owl.error.pushError({sec_category:"进群二维码图片加载失败",content:e,category:"jsError",level:"info"},!0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/deep-sea-dimension/index.js'});require("lancer-async/components/deep-sea-dimension/index.js");$gwx14_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_21 || [];
function gz$gwx14_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'QRCodeVisible']])
Z([3,'onLongPressQRCode'])
Z([3,'widthFix'])
Z([3,'true'])
Z([[7],[3,'QRCodeUrl']])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_21=true;
var x=['./lancer-async/components/deep-sea-source-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_21_1()
var aZH=_v()
_(r,aZH)
if(_oz(z,0,e,s,gg)){aZH.wxVkey=1
var t1H=_mz(z,'image',['bindlongpress',1,'mode',1,'showMenuByLongpress',2,'src',3,'style',4],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/deep-sea-source-code/index.wxml'] = [$gwx14_XC_21, './lancer-async/components/deep-sea-source-code/index.wxml'];else __wxAppCode__['lancer-async/components/deep-sea-source-code/index.wxml'] = $gwx14_XC_21( './lancer-async/components/deep-sea-source-code/index.wxml' );
	;__wxRoute = "lancer-async/components/deep-sea-source-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/deep-sea-source-code/index.js";define("lancer-async/components/deep-sea-source-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../utils/utils.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r="https://i.meituan.com/deepsea",u="https://p0.meituan.net/travelcube/e12c024cadfd9a4eb586fa26e7a1fa6143199.png@0_0_330_280a",i={cid:"c_group_6ksvaslw",category:"group"};Component({properties:{sourceId:{type:String,value:""},width:{type:Number,value:320},openMock:{type:Boolean,value:!1},mockCityId:{type:String,value:""},lancer:Object},data:{QRCodeUrl:"",QRCodeVisible:!1},attached:function(){this.pureData={},this.getSourceCodeInfo()},detached:function(){},ready:function(){},methods:{getCityId:function(){var e=this;return new Promise((function(t){e.data.openMock&&e.data.mockCityId?t(e.data.mockCityId):(0,o.getLocalCity)().then((function(e){var n=e&&e.id||0;t(n)})).catch((function(n){t(0);var a=e.data||{},r=a.sourceId,u=a.lancer,i=(u&&u.getPageInfo&&u.getPageInfo()||{}).pageId;(0,o.msgReport)({sec_category:"Lancer群渠道码组件获取定位城市失败",content:"渠道码Id: ".concat(r,",页面Id: ").concat(i,",获取用户城市定位报错:").concat(JSON.stringify(n))})}))}))},getSourceCodeInfo:function(){var o=this;return n(e().mark((function n(){var i,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(i=o.data.sourceId)){e.next=9;break}return e.next=4,o.getCityId();case 4:c=e.sent,d=getApp().globalData.unionId,o.pureData.unionid=d,o.pureData.sourceId=i,a.request({url:r+"/api/sourceCode/info",header:{"Content-Type":"application/json"},method:"GET",data:{sourceId:i,cityId:c,unionid:d},mtsi:!0,success:function(e){var n=e&&e.data||{},a=n.code,r=n.data;if(console.log(e),0===a&&r){var c=r.orgId,d=r.corpId,s=r.seedCode,p=r.dimensionId,m=r.groupId,l=r.groupQRCode,f=r.sourceStatus;o.pureData=t(t({},o.pureData),{},{orgId:c,corpId:d,groupId:m,seedCode:s,dimensionId:p}),o.report("PV",{custom:{a_num:p,b_num:i,c_num:m,d_num:s}});var g=l||u;1!==f&&l&&(g="https://p0.meituan.net/travelcube/be116f451f28eac0bc60ba2d5515e29042733.png@0_0_330_280a"),o.setData({QRCodeUrl:g},(function(){l&&o.report("MV",{a_num:p,b_num:i,c_num:m,d_num:s},"b_group_hzrolx9l_mv")}))}else o.setData({QRCodeUrl:u},(function(){o.report("PV",{custom:{a_num:-999,b_num:i,c_num:-999,d_num:-999}})}))},fail:function(){o.setData({QRCodeUrl:u},(function(){o.report("PV",{custom:{a_num:-999,b_num:i,c_num:-999,d_num:-999}})}))},complete:function(){o.setData({QRCodeVisible:!0})}});case 9:case"end":return e.stop()}}),n)})))()},onLongPressQRCode:function(){var e=Date.now(),t=this.pureData,n=t.dimensionId,o=t.groupId,u=t.seedCode,i=t.unionid,c=t.sourceId;a.request({url:r+"/api/sourceCode/scanTime",header:{"Content-Type":"application/json"},method:"POST",data:{sourceId:c,dimensionId:n,groupId:o,seedCode:u,unionId:i,scanTime:e},success:function(){},fail:function(){}}),this.report("MC",{a_num:n,b_num:c,c_num:o,d_num:u},"b_group_1oiei0nr_mc")},report:function(e,n,a){(0,o.lxReport)(t({type:e,valLab:n,bid:a},i))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/deep-sea-source-code/index.js'});require("lancer-async/components/deep-sea-source-code/index.js");$gwx14_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_22 || [];
function gz$gwx14_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'newCouponUIType']]])
Z([3,'_div draw-prize-common-contaienr'])
Z([[7],[3,'showTipIf']])
Z([a,[3,'_div tip-container  '],[[7],[3,'contentAnimationClass']]])
Z([3,'tapPop'])
Z([3,'_img close-btn'])
Z([3,'widthFix'])
Z([3,'https://p1.meituan.net/travelcube/bb6407612b60f3a190667d9b76c0a6b01177.png'])
Z([[2,'!'],[[7],[3,'showError']]])
Z([[7],[3,'showError']])
Z([3,'_img'])
Z(z[6])
Z([[7],[3,'imgUrl']])
Z([[7],[3,'showMaskIf']])
Z([3,'_div redpacket-content '])
Z([3,'closeModal'])
Z([a,[3,'_img close-btn  '],[[7],[3,'couponLeaveAnimationClass']]])
Z(z[6])
Z(z[7])
Z(z[3][2])
Z([3,'_div model-cover'])
Z([3,'_img cover-img'])
Z(z[6])
Z([[6],[[7],[3,'couponView']],[3,'modalImage']])
Z([[2,'&&'],[[7],[3,'showTotalAmount']],[[2,'>'],[[7],[3,'totalAmountNum']],[1,0]]])
Z([3,'_div redpacket-content-wrapper'])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[6],[[7],[3,'couponView']],[3,'modalBgColor']]],[1,';']])
Z([[7],[3,'tips']])
Z(z[10])
Z(z[6])
Z([3,'https://p0.meituan.net/travelcube/3f227e655aa2489a730ca04c880ebb015365.png'])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'coupons']])
Z(z[31])
Z([3,'gotoDetail'])
Z([3,'_div item-content'])
Z([[7],[3,'index']])
Z([[7],[3,'coupon']])
Z([3,'_div item-money'])
Z([3,'_div money'])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'coupon']],[3,'couponValue']],[1,0]],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponValue']],[1,'?']]])
Z([[6],[[7],[3,'coupon']],[3,'couponText']])
Z([[6],[[7],[3,'coupon']],[3,'couponTypeDesc']])
Z([3,'_div item-content-right'])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'beginTime']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'MAOYAN_MOVIE_COUPON']]])
Z([[6],[[7],[3,'coupon']],[3,'couponJumpUrl']])
Z([[2,'&&'],[[7],[3,'alreadyStatus']],[[7],[3,'alreadyLink']]])
Z([[7],[3,'showJumpBtn']])
Z([[7],[3,'newCouponUIType']])
Z(z[13])
Z([a,[3,'redpacket-mask-v2 '],z[3][2]])
Z([3,'closeModalV2'])
Z([a,z[16][1],z[16][2]])
Z(z[6])
Z(z[7])
Z([3,'coupon-content'])
Z([[7],[3,'showCoupon']])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[45])
Z([[2,'!'],[[7],[3,'showCoupon']]])
Z([3,'btns'])
Z(z[57])
Z([[6],[[7],[3,'coupon']],[3,'btnText']])
Z([3,'handleLotteryPopup'])
Z([3,'item-share-v2 btn'])
Z([[6],[[7],[3,'coupon']],[3,'btnType']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'share']],[1,'share'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'share']])
Z([3,'icon'])
Z([3,'http://p1.meituan.net/ruler/ff653c88e6f1d39f202b84c6c459fb16760.png'])
Z([[7],[3,'limitShareTimer']])
Z(z[78])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'lottery']])
Z(z[57])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_22=true;
var x=['./lancer-async/components/direct-lottery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_22_1()
var b3H=_v()
_(r,b3H)
if(_oz(z,0,e,s,gg)){b3H.wxVkey=1
var x5H=_n('view')
_rz(z,x5H,'class',1,e,s,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,2,e,s,gg)){o6H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'class',3,e,s,gg)
var cAI=_mz(z,'image',['alt',-1,'catchtap',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(c8H,cAI)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,8,e,s,gg)){h9H.wxVkey=1
}
var o0H=_v()
_(c8H,o0H)
if(_oz(z,9,e,s,gg)){o0H.wxVkey=1
}
var oBI=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(c8H,oBI)
h9H.wxXCkey=1
o0H.wxXCkey=1
_(o6H,c8H)
}
var f7H=_v()
_(x5H,f7H)
if(_oz(z,13,e,s,gg)){f7H.wxVkey=1
var lCI=_n('view')
_rz(z,lCI,'class',14,e,s,gg)
var aDI=_mz(z,'image',['alt',-1,'bindtap',15,'class',1,'mode',2,'src',3],[],e,s,gg)
_(lCI,aDI)
var tEI=_n('view')
_rz(z,tEI,'class',19,e,s,gg)
var eFI=_n('view')
_rz(z,eFI,'class',20,e,s,gg)
var oHI=_mz(z,'image',['class',21,'mode',1,'src',2],[],e,s,gg)
_(eFI,oHI)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,24,e,s,gg)){bGI.wxVkey=1
}
bGI.wxXCkey=1
_(tEI,eFI)
var xII=_mz(z,'view',['class',25,'style',1],[],e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,27,e,s,gg)){oJI.wxVkey=1
var hMI=_mz(z,'image',['class',28,'mode',1,'src',2],[],e,s,gg)
_(oJI,hMI)
}
else{oJI.wxVkey=2
var oNI=_v()
_(oJI,oNI)
var cOI=function(lQI,oPI,aRI,gg){
var eTI=_mz(z,'view',['bindtap',35,'class',1,'data-index',2,'data-param',3],[],lQI,oPI,gg)
var bUI=_n('view')
_rz(z,bUI,'class',39,lQI,oPI,gg)
var xWI=_n('view')
_rz(z,xWI,'class',40,lQI,oPI,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,41,lQI,oPI,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(xWI,fYI)
if(_oz(z,42,lQI,oPI,gg)){fYI.wxVkey=1
}
oXI.wxXCkey=1
fYI.wxXCkey=1
_(bUI,xWI)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,43,lQI,oPI,gg)){oVI.wxVkey=1
}
oVI.wxXCkey=1
_(eTI,bUI)
var cZI=_n('view')
_rz(z,cZI,'class',44,lQI,oPI,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,45,lQI,oPI,gg)){h1I.wxVkey=1
}
var o2I=_v()
_(cZI,o2I)
if(_oz(z,46,lQI,oPI,gg)){o2I.wxVkey=1
}
h1I.wxXCkey=1
o2I.wxXCkey=1
_(eTI,cZI)
_(aRI,eTI)
return aRI
}
oNI.wxXCkey=2
_2z(z,33,cOI,e,s,gg,oNI,'coupon','index','index')
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,47,e,s,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,48,e,s,gg)){cLI.wxVkey=1
}
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
cLI.wxXCkey=1
_(tEI,xII)
_(lCI,tEI)
_(f7H,lCI)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
f7H.wxXCkey=1
f7H.wxXCkey=3
_(b3H,x5H)
}
var o4H=_v()
_(r,o4H)
if(_oz(z,49,e,s,gg)){o4H.wxVkey=1
var c3I=_v()
_(o4H,c3I)
if(_oz(z,50,e,s,gg)){c3I.wxVkey=1
var o4I=_n('view')
_rz(z,o4I,'class',51,e,s,gg)
var a6I=_mz(z,'image',['bindtap',52,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o4I,a6I)
var t7I=_n('view')
_rz(z,t7I,'class',56,e,s,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,57,e,s,gg)){e8I.wxVkey=1
var o0I=_mz(z,'view',['class',58,'data-index',1,'data-param',2],[],e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',61,e,s,gg)
var cDJ=_n('view')
_rz(z,cDJ,'class',62,e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,63,e,s,gg)){hEJ.wxVkey=1
}
var oFJ=_v()
_(cDJ,oFJ)
if(_oz(z,64,e,s,gg)){oFJ.wxVkey=1
}
hEJ.wxXCkey=1
oFJ.wxXCkey=1
_(oBJ,cDJ)
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,65,e,s,gg)){fCJ.wxVkey=1
}
fCJ.wxXCkey=1
_(o0I,oBJ)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,66,e,s,gg)){xAJ.wxVkey=1
}
xAJ.wxXCkey=1
_(e8I,o0I)
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,67,e,s,gg)){b9I.wxVkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
_(o4I,t7I)
var cGJ=_n('view')
_rz(z,cGJ,'class',68,e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,69,e,s,gg)){oHJ.wxVkey=1
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,70,e,s,gg)){lIJ.wxVkey=1
var aJJ=_mz(z,'button',['bind:tap',71,'class',1,'data-type',2,'openType',3],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,75,e,s,gg)){tKJ.wxVkey=1
var oNJ=_mz(z,'image',['class',76,'src',1],[],e,s,gg)
_(tKJ,oNJ)
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,78,e,s,gg)){bMJ.wxVkey=1
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,79,e,s,gg)){xOJ.wxVkey=1
}
xOJ.wxXCkey=1
}
bMJ.wxXCkey=1
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,80,e,s,gg)){eLJ.wxVkey=1
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
eLJ.wxXCkey=1
_(lIJ,aJJ)
}
lIJ.wxXCkey=1
lIJ.wxXCkey=3
}
else{oHJ.wxVkey=2
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(o4I,cGJ)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,81,e,s,gg)){l5I.wxVkey=1
}
l5I.wxXCkey=1
_(c3I,o4I)
}
c3I.wxXCkey=1
c3I.wxXCkey=3
}
b3H.wxXCkey=1
b3H.wxXCkey=3
o4H.wxXCkey=1
o4H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/direct-lottery/index.wxml'] = [$gwx14_XC_22, './lancer-async/components/direct-lottery/index.wxml'];else __wxAppCode__['lancer-async/components/direct-lottery/index.wxml'] = $gwx14_XC_22( './lancer-async/components/direct-lottery/index.wxml' );
	;__wxRoute = "lancer-async/components/direct-lottery/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/direct-lottery/index.js";define("lancer-async/components/direct-lottery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Arrayincludes");var a=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),i=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),s=require("../../utils/getHost.js"),u=require("../../utils/task-center.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),l={base64:require("../../../npm/crypto-js/enc-base64.js"),utf8:require("../../../npm/crypto-js/enc-utf8.js")},p=getApp(),d=p.Lancer.config,m=function(t){var e=String(t),a=l.utf8.parse(e);return l.base64.stringify(a)},h=0,f=1,g=2,T=3;Component({properties:{contentAnimationClass:{type:String,value:""},couponLeaveAnimationClass:{type:String,value:""},lotteryID:{type:String,value:""},taskId:{type:String,value:""},bgImg:{type:String,value:""},successImg:{type:String,value:""},successImgType:{type:String,value:""},prizeNameFontSize:{type:String,value:""},prizeNameFontColor:{type:String,value:""},prizeDescFontSize:{type:String,value:""},prizeDescFontColor:{type:String,value:""},failImg:{type:String,value:""},noChance:{type:String,value:""},showModel:{type:String,value:""},failUrl:String,noChanceUrl:{type:String,value:""},errorImgTip:{type:String,value:""},errorImg:{type:String,value:""},imageSetting:{type:Object,value:function(){return{index:0,height:"",offsetX:"",offsetY:""}}},shouCounponList:{type:Boolean,value:!1},couponView:{type:Object,value:function(){return{modalImage:"",modalBgColor:""}}},descMaxWidth:{type:Number,value:100},lancer:{type:Object},closeTime:{type:Number,value:3},newCouponUIType:{type:Boolean,value:!1},limitTimer:{type:Number,value:10}},data:{baseDomain:"http://cube.meituan.com",sourceType:"MEI_TUAN",disabled:!1,showTip:!1,imgUrl:"https://p0.meituan.net/travelcube/47221e80c5f01d6db4426d70ceaa6b02343559.png@750w_80q",title:"",desc:"",resultJumpUrl:"",showMask:!1,coupons:[],bids:{},showTipStatus:!1,showMaskIf:!1,totalAmountNum:0,maxHeight:510,statusTextColor:"#4c4e50",tips:"",showJumpBtn:!1,btnText:"立即去使用",jumpBtnColor:"#fff",jumpUrl:"",showTotalAmount:!1,totalAmount:{text:"优惠券已入账",subText:"快去使用吧",color:"#fff"},jumpClose:!1,alreadyStatus:!1,alreadyLink:"",aleadyButtonColor:"#FF9900",timer:null,showError:!1,clearAnimationFrame:!1,showTimeoutText:!1,noTimeoutText:"内分享好友再抽 2 次",timeoutText:"分享好友再抽 1 次",defaultNotimeText:"10分钟"},attached:function(){var t=this;console.log("come to direct-lottery,properties",this.properties);try{this.getEnv();var e=this.data.lancer;this.drawListen=this.draw.bind(this),this.setTipInfoListen=function(t){t.name;var e=t.code,a=t.data,o=t.msg;this.setTipInfo(e,a,o)}.bind(this),this.clearModalListen=this.clearModal.bind(this),e.event.on("drawDirectLottery",this.drawListen),e.event.on("directLotterySetTipInfo",this.setTipInfoListen),e.event.on("updateLimitTimer",(function(a){console.log("taskReceiveTime",a);var o=60*t.data.limitTimer*1e3;a?t.setData({limitShareTimer:a+o,clearAnimationFrame:!1}):t.setData({limitShareTimer:0,timeoutText:"10分钟内分享好友再抽2次"});var n=o-(Date.now()-a);t.countdownTimer&&clearTimeout(t.countdownTimer),t.countdownTimer=setTimeout((function(){t.button_name="超时分享任务",t.setData({showTimeoutText:!0,limitShareTimer:0}),e&&e.lxReport({type:"MV",bid:"b_cube_oxhd9jyo_mv",valLab:{button_status:t.status?"抽奖成功":"抽奖失败",button_name:t.button_name,coupon_id:-999,bu_code:-999}})}),n)})),getApp().event.on("logout",this.clearModalListen),this.setScaleRatio()}catch(t){console.log("error",t)}},detached:function(){var t=this.data.lancer;t.event.off("drawDirectLottery",this.drawListen),t.event.off("directLotterySetTipInfo",this.setTipInfoListen),this.removeTimer(),clearTimeout(this.closeModalTimer)},pageLifetimes:{},methods:{clearModal:function(){this.closeModalByStatus(T),this.setData({clearAnimationFrame:!0})},setScaleRatio:function(){var t=this;c.getSystemInfo({success:function(e){var a=e.windowHeight/e.windowWidth;t.setData({scaleRatio:a/(1624/750)})}})},removeTimer:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},draw:function(){this.drawPrize("NORMAL_DRAW")},setTipInfo:function(t,e,a){try{var o=this.data.lancer;if(o&&o.event.emit("game:nextBtnClick",{id:this.data.lotteryID,code:t}),!0===this.data.newCouponUIType)return void this.setTipInfoV2(t,e,a);var n={};switch(t){case 0:this.data.shouCounponList&&e&&"PRIZE_COUPON"===e.prizeType?n.coupon=e.sendCouponResultList:"custom"===this.data.successImgType?(n.msg="恭喜您获得".concat(e.prizeName,"!"),n.desc=e.prizeRedeemCode?e.prizeRedeemCode:e.prizeDesc,this.data.successImg&&(n.url=this.data.successImg,n.msg="".concat(e.prizeName,"!"))):n.url=e.prizeImageUrl;break;case 1001:case-1001:n.msg="未登录，将跳转登录",p&&p.accountSDK&&p.accountSDK.login();break;case 1002:case 999999999:n.msg="今日抽奖机会已用完~",this.data.noChance&&(n.url=this.data.noChance,n.msg="",n.title="");break;case 1003:case 1010:case 1014:case 1007:case 1017:case 1004:case 1092:case 1094:n.msg="真遗憾，没有中奖！",this.data.failImg&&(n.url=this.data.failImg,n.msg="",n.title="");break;case 1005:n.msg=a;break;case 4e3:case 5e3:case-10241e3:n.msg="网络延时，请重试抽奖!";break;case 1010101010:case-10:n.msg="当前网络状况不佳，请稍后再试";break;default:n.msg=a}n.coupon?(this.setData({showMask:!0,showMaskIf:!0,coupons:this.formate(n.coupon),showTipIf:!1}),o&&o.lxReport({type:"MV",bid:"b_cube_y3dfkr4a_mv",valLab:{coupon_id:n.coupon[0]&&n.coupon[0].couponType||"-999",bu_code:n.coupon[0]&&n.coupon[0].playWayId||"-999"},tag:!0,ctx:this})):n.url?this.setData({imgUrl:n.url,title:n.msg,desc:n.desc,showTip:!0,showTipIf:!0,showError:!1,showMaskIf:!1}):(n.url=n.msg?this.data.errorImgTip:this.data.errorImg,this.setData({imgUrl:n.url,title:"",desc:n.msg||a||"",showTip:!0,showTipIf:!0,showError:!0,showMaskIf:!1})),this.autoCloseByTimeout(),o&&o.lxReport({type:"MV",bid:"b_cube_m5jwttcp_mv",valLab:{}})}catch(t){this.setData({showTip:!1,showTipIf:!1,showMaskIf:!1,leftCloseTime:this.data.closeTime})}},setTipInfoV2:function(t,e,a){try{var o=this.data.lancer,n={},r={};switch(t){case 0:n.coupon=e.sendCouponResultList,this.lotteryStatus===u.LOTTERY_STATUS.HAS_SHARE_CHANCE?(r.btnType="share",r.btnText="分享再抽2次",this.button_name="限时分享任务"):this.lotteryStatus===u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE?(r.btnText="继续抽奖",r.btnType="lottery",this.button_name="去抽奖"):(r.btnText="",this.button_name="去使用");break;case 1003:case 1002:case 999999999:case 1010:case 1007:case 1014:case 1017:case 1004:case 1092:case 1094:n.title="再接再厉！",n.msg="很遗憾，你未能中奖~",this.lotteryStatus===u.LOTTERY_STATUS.HAS_SHARE_CHANCE?(n.btnText="限时分享再抽 2 次",n.btnType="share",this.button_name="限时分享任务"):this.lotteryStatus===u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE?(n.btnText="再抽一次",n.btnType="lottery",this.button_name="去抽奖"):(n.msg="你未能中奖~\n别灰心，明天可再获得抽奖机会",n.btnText="我知道了",n.btnType="close",n.addBtnSyle=!0,this.button_name="关闭窗口");break;default:n.title=a?"参与失败":"出错啦",n.msg=a||"网络不给力，抽奖失败",n.btnText=a?"重抽一次":"再试一次",n.btnType="lottery",n.addBtnSyle=!a,this.button_name=a?"去抽奖":"再试一次"}if(n.coupon){var i=this.formate(n.coupon)[0];Object.assign(i,r),this.setData({showMask:!0,showMaskIf:!0,showCoupon:!0,coupon:i})}else this.setData({showMask:!0,showMaskIf:!0,showCoupon:!1,tipInfo:n});var s=n.coupon?1:0,c=s?n.coupon[0]&&n.coupon[0].couponType:"-999",l=s?n.coupon[0]&&n.coupon[0].playWayId:"-999";this.status=s,o&&o.lxReport({type:"MV",bid:"b_cube_oxhd9jyo_mv",valLab:{button_status:s?"抽奖成功":"抽奖失败",button_name:this.button_name,coupon_id:c,bu_code:l}}),o&&o.lxReport({type:"MV",bid:"b_cube_m5jwttcp_mv",valLab:{}})}catch(t){console.log(t)}},gotoCoupon:function(){this.closeModalByStatus(f,(function(){c.navigateTo({url:"/pt-skyline/coupons/coupons"})}))},handleLotteryPopup:function(t){var e=this.data.lancer,a=(t.currentTarget.dataset||{}).type;if("close"===a)this.closeModalByStatus(h);else if("lottery"===a||"share"===a){var o="lottery"===a?g:h;this.closeModalByStatus(o,(function(){e.event.emit("handleTipPopup",a)}))}e&&e.lxReport({type:"MC",bid:"b_cube_oxhd9jyo_mc",valLab:{button_status:this.status?"抽奖成功":"抽奖失败",button_name:this.button_name,bu_code:"-999",coupon_id:"-999"},tag:!0,ctx:this})},hideTip:function(){this.setData({showTip:!1,showTipIf:!1,leftCloseTime:this.data.closeTime})},tapPop:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(this.data.lancer.event.emit("lotteryResultClose",{status:0}),this.removeTimer(),this.hideTip(),t){var e=this.properties||{},a=e.lancer;a&&a.lxReport({type:"MC",bid:"b_cube_m5jwttcp_mc",valLab:{}})}},closeModalV2:function(){var t=this,e=this.data.lancer;this.closeModalByStatus(h,(function(){t.lotteryStatus===u.LOTTERY_STATUS.NO_LOTTERY_CHANCE&&c.showToast({icon:"none",title:"今日次数用尽 明日再来吧~",duration:1e3}),t.countdownTimer&&(clearTimeout(t.countdownTimer),t.setData({clearAnimationFrame:!0}))})),e&&e.lxReport({type:"MC",bid:"b_cube_m5jwttcp_mc",valLab:{}})},closeModalByStatus:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;this.data.lancer.event.emit("lotteryResultClose",{status:t}),setTimeout((function(){e.setData({showMask:!1,showMaskIf:!1},(function(){a&&a()}))}),500)},closeModal:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(this.data.lancer.event.emit("lotteryResultClose"),this.removeTimer(),e){var o=this.properties||{},n=o.lancer;n&&n.lxReport({type:"MC",bid:"b_cube_m5jwttcp_mc",valLab:{}})}this.closeModalTimer=setTimeout((function(){t.setData({showMask:!1,showMaskIf:!1,leftCloseTime:t.data.closeTime},(function(){a&&a()}))}),500)},autoCloseByTimeout:function(){var t=this,e=this.data.closeTime;this.removeTimer(),this.timer=setInterval((function(){--e,t.setData({leftCloseTime:e}),e<=0&&(t.removeTimer(),t.data.showMaskIf&&t.closeModal(!1),t.data.showTipIf&&t.tapPop(!1))}),1e3)},drawPrize:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"NORMAL_DRAW";this.setData({resultJumpUrl:""}),this.data.disabled||(this.setData({disabled:!0}),this.drawLotteryRequest(e,(function(e){t.setData({disabled:!1}),t.data.lancer.event.emit("lotteryRequest",e),t.handlelotteryStatus()})))},handlelotteryStatus:function(){var t=this;return n(o().mark((function e(){var a,n,r,i,s;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.requestSecret();case 2:a=e.sent,n=t.data.lancer,r=a.data||{},i=r.drawLimitCount,s=r.extraCountCanGain,t.lotteryStatus=i>0?u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE:2===s?u.LOTTERY_STATUS.HAS_SHARE_CHANCE:u.LOTTERY_STATUS.NO_LOTTERY_CHANCE,n.event.emit("updateDrawStatus",{lotteryData:a,id:t.data.lotteryID,lotteryStatus:t.lotteryStatus});case 7:case"end":return e.stop()}}),e)})))()},requestSecret:function(){var t=this;return n(o().mark((function e(){var a,n,r,i,u;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=p.globalData,n=a.token,r=a.userId,i=a.openId,u="".concat((0,s.getHost)(t.env),"/topcube/api/toc/drawLottery/drawLotterySurplus"),e.abrupt("return",c.request({url:u,data:{drawLotterySecret:t.data.lotteryID,sourceType:"MEI_TUAN",userId:r,ecube_sid:n,mini_program_token:n,openId:i}}).then((function(t){if(t&&t.data)return t.data})));case 3:case"end":return e.stop()}}),e)})))()},drawLotteryRequest:function(t,e){var a=this;return n(o().mark((function n(){var r,u,c,l,d,h,f,g,T,b,y,v,w,_,S;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(o.prev=0,p.login&&p.globalData&&p.globalData.token){o.next=4;break}return console.error("未登录，抽奖失败"),o.abrupt("return",e({code:1001,msg:"未登录，抽奖失败"}));case 4:return o.next=6,i.getCityInfo();case 6:return r=o.sent,u=r.id,o.next=10,i.getLocalCity();case 10:return c=o.sent,l=c.id,o.next=14,a.getOpenId();case 14:return d=o.sent,o.next=17,a.getRiskParams();case 17:if(h=o.sent,f=p.globalData,g=f.token,T=f.userId,b=f.uuid,T){o.next=22;break}return a.data.disabled=!1,o.abrupt("return",e({code:1001,msg:"未登录，抽奖失败"}));case 22:y=a.data,v=y.sourceType,w=y.lotteryID,_={userId:T,ecube_sid:g,mini_program_token:g,sourceType:v,drawLotterySecret:w,drawType:"ALONE_DRAW",drawWay:t,positionCityId:l,uuid:b,visitCityId:u,openId:d},S="".concat((0,s.getHost)(a.env),"/topcube/api/toc/drawLottery/userDrawLottery?mini_program_token=").concat(g),_.riskForm=m(JSON.stringify(h)),a.getDrawData(S,_,e),o.next=33;break;case 29:return o.prev=29,o.t0=o.catch(0),console.error("err",o.t0),o.abrupt("return",e({code:4e3}));case 33:case"end":return o.stop()}}),n,null,[[0,29]])})))()},getDrawData:function(t,e,o){var n=this;(0,r.request)({data:a({},e),url:t,method:"POST",timeout:3e3,success:function(t){t&&t.data?o(t.data):(p.owl&&n.msgReport(JSON.stringify({name:"userDrawLottery res",msg:"res none",tags:{responseType:"responseType none"}})),o({code:500,msg:"res none"}))},fail:function(){o({code:1010101010,msg:""})}})},getShareData:function(t,e,o){(0,r.request)({data:a({},e),url:t,method:"POST",success:function(t){t&&200===t.statusCode?o(t.data):o(!1)},fail:function(){o(!1)}})},extractNumberFromPageId:function(t){if(!t)return console.log("pageId is undefined or null"),null;var e=t.match(/cube(\d+)/);return e?parseInt(e[1],10):(console.log("No numbers found in pageId"),null)},getRiskParams:function(){var t=p.globalData||{},e=t.uuid,a=t.userId,o=t.openId,n=t.openIdCipher,r=this.data.lancer.pageInfo,i=r.pageId,s=void 0===i?"":i,u=r.name,c=this.extractNumberFromPageId(s);return new Promise((function(t){p.finger?p.finger.then((function(r){r.finger.g((function(r){t({uuid:e,wechatFingerprint:r,openid:o,expoId:n,version:"8.39.103",platform:13,app:214,ip:"",activityId:c,activityName:u,campaignType:16,userid:a})}))})).catch((function(){t({})})):t({})}))},getOpenId:function(){return new Promise((function(t){var e=p.globalData.openId;e?t(e):p.getOpenId&&p.getOpenId().then((function(e){t(e)}))}))},msgReport:function(t){var e=t.name,a=t.tags,o=t.msg;p.owl&&p.owl.error&&p.owl.error.pushError({sec_category:e,content:o,level:"warn",tags:a},!0)},go:function(){this.data.jumpBtn.jumpUrl&&this.linkJump(this.data.jumpBtn.jumpUrl,this.data.jumpClose)},gotoDetail:function(t){var e=t.currentTarget.dataset,a=e.param;e.index;if(a&&a.couponJumpUrl){this.linkJump(a.couponJumpUrl,this.data.jumpClose);var o=(this.properties||{}).lancer;o&&o.lxReport({type:"MC",bid:"b_cube_y3dfkr4a_mc",valLab:{bu_code:a.couponType||"-999",coupon_id:a.playWayId||"-999"},tag:!0,ctx:this})}},gotoDetailV2:function(t){var e=t.currentTarget.dataset.param,a=(e||{}).couponJumpUrl;this.linkJump(a||"/pt-skyline/coupons/coupons",this.data.jumpClose);var o=(this.properties||{}).lancer;o&&o.lxReport({type:"MC",bid:"b_cube_oxhd9jyo_mc",valLab:{bu_code:e.couponType||"-999",coupon_id:e.playWayId||"-999",button_status:"抽奖成功",button_name:"去使用"},tag:!0,ctx:this})},tipsClick:function(){},moneySize:function(t){return"?"===t?"62rpx":t>100?"40rpx":t>0?String(t).indexOf(".")>-1&&String(t).length>3?"40rpx":"62rpx":String(t).indexOf(".")>-1&&String(t).length>3?"50rpx":"40rpx"},formate:function(t){var a=this;return t.forEach((function(t){var o=(t||{}).couponValueDesc;if(o&&o.includes("折")){var n=o.split("折"),r=e(n,1)[0];t.couponValueDesc=r,t.couponText="折"}t.beginTime=a.getDate(t.beginTime),t.endTime=a.getDate(t.endTime)})),t},getDate:function(t){if(!t)return"";var e=new Date(t),a=e.getFullYear(),o=e.getMonth()+1,n=e.getDate(),r=String(o).padStart(2,"0"),i=String(n).padStart(2,"0");return"".concat(a,".").concat(r,".").concat(i)},getEnv:function(){var t,e=this.data.lancer.pageInfo.pageId,a=void 0===e?"":e;"preview"===d.env.renderType?t="local":a.indexOf("test")>=0?t="test":a.indexOf("staging")>=0&&(t="staging"),this.env=this.data.lancerEnv||t||"prod"},shareLotteryRequest:function(t,e){var a=this;return n(o().mark((function n(){var r,i,u,c,l,d,h;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return r=p.globalData,i=r.userId,u=r.token,o.next=3,a.getOpenId();case 3:return c=o.sent,o.next=6,a.getRiskParams();case 6:l=o.sent,d={userId:i?"".concat(i):0,sourceType:a.data.sourceType,ecube_sid:u||"",mini_program_token:u||"",drawLotterySecret:a.data.lotteryID,drawLotteryLimitAdditionalType:t,drawLotteryActivityId:a.data.lancer.pageInfo.pageId||0,openId:c},h="".concat((0,s.getHost)(a.env),"/topcube/api/toc/drawLottery/additionalIncreDrawLotteryCount"),d.riskForm=m(JSON.stringify(l)),a.getShareData(h,d,e);case 11:case"end":return o.stop()}}),n)})))()},linkJump:function(t,e){0===t.indexOf("/")?e?c.redirectTo({url:t}):c.navigateTo({url:t}):0===t.indexOf("http")?c.navigateTo({url:"/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(t))}):c.navigateTo({url:t})},lancerJump:function(){var t=this.data.href,e=t.type,a=t.value,o=this.data.lancer;switch(e){case"to":c.navigateTo({url:a});break;case"back":c.navigateBack({delta:a});break;case"tab":c.switchTab({url:a});break;case"launch":c.reLaunch({url:a});break;case"redirect":c.redirectTo({url:a});break;case"emit":o.event.emit(a)}},qparams:function(t){var e=t.indexOf("?");if(-1===e)return{};for(var a={},o=t.slice(e+1).split("&"),n=0;n<o.length;n++){var r=o[n].split("=");a[decodeURIComponent(r[0])]=decodeURIComponent(r[1])}return a},formToRpx:function(t){return-1!==String(t).indexOf("rem")?"".concat(100*parseFloat(t),"rpx"):-1!==String(t).indexOf("rpx")?t:"".concat(parseFloat(t),"rpx")}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/direct-lottery/index.js'});require("lancer-async/components/direct-lottery/index.js");$gwx14_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_23 || [];
function gz$gwx14_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_23=true;
var x=['./lancer-async/components/drawing-times/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/drawing-times/index.wxml'] = [$gwx14_XC_23, './lancer-async/components/drawing-times/index.wxml'];else __wxAppCode__['lancer-async/components/drawing-times/index.wxml'] = $gwx14_XC_23( './lancer-async/components/drawing-times/index.wxml' );
	;__wxRoute = "lancer-async/components/drawing-times/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/drawing-times/index.js";define("lancer-async/components/drawing-times/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),a=getApp(),r=a.Lancer.config;Component({properties:{secretId:{type:String,value:""},none:{type:String},additional:{type:String},drawText:{type:Object,value:function(){return{text:"剩余抽奖次数 #num# 次",size:30,color:"#aaa"}}},lancer:{type:Object,value:null}},observers:{secretId:function(){this.dataInit()}},data:{drawLotteryLimitType:"",drawLimitCount:-1,extraCountCanGain:1,fixedCount:1,drawTextString:""},attached:function(){this.getEnv();var t=this.data.lancer;this.listen=this.nextBtnClick.bind(this),this.getUserInfo(),t.event.on("game:nextBtnClick",this.listen)},detached:function(){clearTimeout(this.timer),this.timer=null,this.data.lancer.event.off("game:nextBtnClick",this.listen)},methods:{nextBtnClick:function(t){t.id===this.data.secretId&&this.dataInit()},getLogin:function(){var t=this;return new Promise((function(e){a.login?a.login((function(){var n=a.globalData,r=n.userId,i=n.token;e({userId:r,token:i}),t.data.lancer.event.emit("LOGIN"),console.log("登录成功了")}),(function(){e({userId:-1,token:""})})):e({userId:-1,token:""})}))},getUserInfo:function(){var n=arguments,r=this;return e(t().mark((function e(){var i,o,s,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n.length>0&&void 0!==n[0]&&n[0])){t.next=11;break}return t.next=4,r.getLogin();case 4:i=t.sent,o=i.userId,s=i.token,r.userId=o,r.token=s,t.next=14;break;case 11:u=a.globalData,d=u.userId,c=u.token,r.userId=d,r.token=c;case 14:r.dataInit();case 15:case"end":return t.stop()}}),e)})))()},getData:function(){var t=this;return new Promise((function(e,n){t.openId?t.requestSecret(e,n):a.getOpenId&&a.getOpenId().then((function(a){t.openId=a,t.requestSecret(e,n)}))}))},dataInit:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("dataInit",n.userId),n.userId){t.next=5;break}return t.next=4,n.getUserInfo(!0);case 4:return t.abrupt("return");case 5:n.getData().then((function(t){if(0===t.code&&t.data){var e=t.data.drawLimitCount||t.data.extraCount||0,a=t.data.extraCountCanGain||0,r=n.handleText(e,a);n.setData({drawLimitCount:e,extraCountCanGain:a,fixedCount:t.data.fixedCount||0,drawLotteryLimitType:t.data.drawLotteryLimitType,drawTextString:r}),n.startRefresh()}else{var i,o,s=(null==t||null===(i=t.data)||void 0===i?void 0:i.extraCountCanGain)||0;o=1008===t.code?"99+":0;var u=n.handleText(o,s);n.setData({drawLimitCount:o,drawTextString:u})}}),(function(){var t=n.handleText(0,0);n.setData({drawLimitCount:0,drawTextString:t})}));case 6:case"end":return t.stop()}}),e)})))()},handleText:function(t,e){if(0!==t){var n=-1===t?"--":t;return this.data.drawText.text.replace("#num#",n)}return 0===t&&0!==e?this.data.additional:0===t&&0===e?this.data.none:void 0},requestSecret:function(t,e){var a="".concat(function(t){var e="";switch(t){case"test":e="http://mf.travel.test.meituan.com";break;case"staging":case"dev":e="http://test.i.meituan.com";break;default:e="https://cube.meituan.com"}return e}(this.env),"/topcube/api/toc/drawLottery/drawLotterySurplus");n.request({data:{drawLotterySecret:this.data.secretId,sourceType:"MEI_TUAN",userId:this.userId,ecube_sid:this.token,mini_program_token:this.token,openId:this.openId},url:a,success:function(e){t(e.data)},fail:function(t){e(t)}})},startRefresh:function(){var t=this;clearTimeout(this.timer),this.timer=setTimeout((function(){t.dataInit()}),3e3)},getEnv:function(){var t,e=this.data.lancer.pageInfo.pageId,n=void 0===e?"":e;"preview"===r.env.renderType?t="local":n.indexOf("test")>=0?t="test":n.indexOf("staging")>=0&&(t="staging"),this.env=t||"prod"}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/drawing-times/index.js'});require("lancer-async/components/drawing-times/index.js");$gwx14_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_24 || [];
function gz$gwx14_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'ruleDesc']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_24=true;
var x=['./lancer-async/components/fission-activity-rule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_24_1()
var cRJ=_v()
_(r,cRJ)
if(_oz(z,0,e,s,gg)){cRJ.wxVkey=1
}
cRJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/fission-activity-rule/index.wxml'] = [$gwx14_XC_24, './lancer-async/components/fission-activity-rule/index.wxml'];else __wxAppCode__['lancer-async/components/fission-activity-rule/index.wxml'] = $gwx14_XC_24( './lancer-async/components/fission-activity-rule/index.wxml' );
	;__wxRoute = "lancer-async/components/fission-activity-rule/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/fission-activity-rule/index.js";define("lancer-async/components/fission-activity-rule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=getApp(),i="".concat("https://i.meituan.com/api/groupfission","/activityRule");Component({ready:function(){var n=this,o=getCurrentPages(),s=(o[o.length-1]||{}).options.activityId;e.hideShareMenu({menus:["shareAppMessage"]}),a.login((function(){e.showLoading();var o=a.globalData.token;t.request({url:i,data:{activityId:s},header:{token:o}}).then((function(t){var a=(t||{}).data,i=a.code,o=a.data;if(e.hideLoading(),0===i&&o){var s=(o||{}).ruleDesc,r=void 0===s?"":s,d=JSON.parse(r);n.setData({ruleDesc:d})}else e.showToast({title:"请稍后再试~",icone:"none"})})).catch((function(){e.hideLoading(),e.showToast({title:"请稍后再试~",icone:"none"})}))}))},methods:{}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/fission-activity-rule/index.js'});require("lancer-async/components/fission-activity-rule/index.js");$gwx14_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_25 || [];
function gz$gwx14_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLeftBtn']])
Z([[2,'&&'],[[7],[3,'fixed']],[[2,'!'],[[7],[3,'isCustom']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_25=true;
var x=['./lancer-async/components/fixed-navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_25_1()
var oTJ=_n('view')
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,0,e,s,gg)){cUJ.wxVkey=1
}
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,1,e,s,gg)){oVJ.wxVkey=1
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
_(r,oTJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/fixed-navigation-bar/index.wxml'] = [$gwx14_XC_25, './lancer-async/components/fixed-navigation-bar/index.wxml'];else __wxAppCode__['lancer-async/components/fixed-navigation-bar/index.wxml'] = $gwx14_XC_25( './lancer-async/components/fixed-navigation-bar/index.wxml' );
	;__wxRoute = "lancer-async/components/fixed-navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/fixed-navigation-bar/index.js";define("lancer-async/components/fixed-navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{title:String,fixed:Boolean,isCustom:Boolean,zIndex:Number,bgColor:String,titleColorGradient:Boolean,initialTitleColor:String,titleColor:String,showLeftBtn:Boolean,leftBtnColorGradient:String,initialLeftBtnColor:String,leftBtnColor:String,leftBtnPath:String,lancer:Object},data:{marginRight:0,statusBarHeight:20,navBarHeight:44,totalHeight:64,navStyle:{background:"transparent",titleColor:"",leftBtnColor:""}},attached:function(){var e=this;this.opacity=0;var i=this.data,a=i.lancer,n=i.isCustom;this.setTitleListen=function(t){e.setData({title:t})},a.event.on("navigation-bar:update_title",this.setTitleListen),this.pageScrollListen=function(t){e.timer||(e.timer=setTimeout((function(){clearTimeout(e.timer),e.timer=null}),20),e.navOpacityChange(t))},n&&a.event.on("PAGE_SCROLL",this.pageScrollListen),t.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.system||"",n=t.statusBarHeight;void 0===n&&(n=20);var o=i.includes("iOS"),r=o?44:48,l=n+r;e.setData({statusBarHeight:n,navBarHeight:r,totalHeight:l},(function(){a.event.emit("navigation-bar:update_height",l)}))}})},detached:function(){var t=this.data.lancer;t.event.off("navigation-bar:update_title",this.setTitleListen),t.event.off("PAGE_SCROLL",this.pageScrollListen)},ready:function(){},methods:{goBack:function(){getCurrentPages().length>1?t.navigateBack():t.reLaunch({url:this.data.leftBtnPath})},navOpacityChange:function(t){var e=this.data,i=e.totalHeight,a=void 0===i?64:i,n=e.bgColor,o=e.leftBtnColor,r=e.titleColor,l=e.leftBtnColorGradient,s=e.titleColorGradient;t>a&&1===this.opacity||(t<10?this.opacity>0&&(this.opacity=0,this.setData({navStyle:{background:"transparent",titleColor:"",leftBtnColor:""}})):(this.opacity=t>a?1:t/a,this.setData({navStyle:{background:n&&this.hexToRgba(n,this.opacity)||"transparent",titleColor:s?this.hexToRgba(r,this.opacity):r,leftBtnColor:l?this.hexToRgba(o,this.opacity):o}})))},hexToRgba:function(t,e){var i=t.toLowerCase(),a=t;if(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(i)){if(4===i.length){for(var n="#",o=1;o<4;o++)n+=i.slice(o,o+1),n+=i.slice(o,o+1);i=n}for(var r=[],l=1;l<7;l+=2)r.push(parseInt("0x"+i.slice(l,l+2)));a="rgba(".concat(r[0],",").concat(r[1],",").concat(r[2],",").concat(e,")")}return a}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/fixed-navigation-bar/index.js'});require("lancer-async/components/fixed-navigation-bar/index.js");$gwx14_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_26 || [];
function gz$gwx14_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'floor'])
Z([[2,'!'],[[7],[3,'noData']]])
Z([[7],[3,'list']])
Z([3,'sameModuleIndex'])
Z([a,[3,'floor-container floor-container-'],[[6],[[7],[3,'item']],[3,'tabId']]])
Z([a,[3,'background: '],[[7],[3,'background']],[3,'; margin-bottom: '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[[6],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[3,'noData']]],[1,0],[1,24]],[3,'rpx']])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[[6],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[3,'noData']]]])
Z([3,'floor-header'])
Z([3,'header-image'])
Z([3,'heightFix'])
Z([[6],[[7],[3,'item']],[3,'headerImage']])
Z([3,'width: auto'])
Z([[6],[[7],[3,'item']],[3,'countdown']])
Z([3,'countDownOut'])
Z([3,'flashSale-count-down'])
Z(z[12])
Z([[7],[3,'serverTime']])
Z([[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]])
Z([3,'idx'])
Z([3,'card'])
Z([[6],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[3,'list']])
Z([3,'itemId'])
Z([3,'onClickCard'])
Z([3,'flash-sale-card-mv'])
Z([[7],[3,'idx']])
Z(z[4][2])
Z([[6],[[7],[3,'card']],[3,'wxUrl']])
Z([[9],[[8],'card',[[7],[3,'card']]],[[8],'idx',[[7],[3,'idx']]]])
Z([3,'flash-sale-card'])
Z([[6],[[6],[[7],[3,'floorDataList']],[[6],[[7],[3,'item']],[3,'tabId']]],[3,'watchMore']])
Z([3,'onClickWatchMoreBtn'])
Z(z[4][2])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/740103402c9069d32036dc0fb2e5fba64142.png'])
Z([3,'skeleton'])
Z(z[32])
Z([3,'https://p0.meituan.net/travelcube/e23fa08e8b1dbf8ea1b4cec63194932555691.png@0_0_495_276a'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_26=true;
var x=['./lancer-async/components/flash-sale/index.wxml','card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_26_1()
var aXJ=e_[x[0]].i
_ai(aXJ,x[1],e_,x[0],1,1)
var tYJ=_n('view')
_rz(z,tYJ,'class',0,e,s,gg)
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,1,e,s,gg)){eZJ.wxVkey=1
var b1J=_v()
_(eZJ,b1J)
var o2J=function(o4J,x3J,f5J,gg){
var h7J=_mz(z,'view',['class',4,'style',1],[],o4J,x3J,gg)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,6,o4J,x3J,gg)){o8J.wxVkey=1
var o0J=_n('view')
_rz(z,o0J,'class',7,o4J,x3J,gg)
var aBK=_mz(z,'image',['class',8,'mode',1,'src',2,'style',3],[],o4J,x3J,gg)
_(o0J,aBK)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,12,o4J,x3J,gg)){lAK.wxVkey=1
var tCK=_mz(z,'countdown',['bind:success',13,'className',1,'countdown',2,'serverTime',3],[],o4J,x3J,gg)
_(lAK,tCK)
}
lAK.wxXCkey=1
lAK.wxXCkey=3
_(o8J,o0J)
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,17,o4J,x3J,gg)){c9J.wxVkey=1
var bEK=_v()
_(c9J,bEK)
var oFK=function(oHK,xGK,fIK,gg){
var hKK=_mz(z,'view',['bindtap',22,'class',1,'data-index',2,'data-tab',3,'data-url',4],[],oHK,xGK,gg)
var oLK=_v()
_(hKK,oLK)
var cMK=_oz(z,28,oHK,xGK,gg)
var oNK=_gd(x[0],cMK,e_,d_)
if(oNK){
var lOK=_1z(z,27,oHK,xGK,gg) || {}
var cur_globalf=gg.f
oLK.wxXCkey=3
oNK(lOK,lOK,oLK,gg)
gg.f=cur_globalf
}
else _w(cMK,x[0],1,1020)
_(fIK,hKK)
return fIK
}
bEK.wxXCkey=2
_2z(z,20,oFK,o4J,x3J,gg,bEK,'card','idx','itemId')
var eDK=_v()
_(c9J,eDK)
if(_oz(z,29,o4J,x3J,gg)){eDK.wxVkey=1
var aPK=_mz(z,'image',['bindtap',30,'data-tab-id',1,'mode',2,'src',3],[],o4J,x3J,gg)
_(eDK,aPK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
}
else{c9J.wxVkey=2
var tQK=_v()
_(c9J,tQK)
var eRK=_oz(z,34,o4J,x3J,gg)
var bSK=_gd(x[0],eRK,e_,d_)
if(bSK){
var oTK={}
var cur_globalf=gg.f
tQK.wxXCkey=3
bSK(oTK,oTK,tQK,gg)
gg.f=cur_globalf
}
else _w(eRK,x[0],1,1440)
}
o8J.wxXCkey=1
o8J.wxXCkey=3
c9J.wxXCkey=1
c9J.wxXCkey=3
_(f5J,h7J)
return f5J
}
b1J.wxXCkey=4
_2z(z,2,o2J,e,s,gg,b1J,'item','index','sameModuleIndex')
}
else{eZJ.wxVkey=2
var xUK=_mz(z,'image',['mode',35,'src',1],[],e,s,gg)
_(eZJ,xUK)
}
eZJ.wxXCkey=1
eZJ.wxXCkey=3
eZJ.wxXCkey=3
_(r,tYJ)
aXJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/flash-sale/index.wxml'] = [$gwx14_XC_26, './lancer-async/components/flash-sale/index.wxml'];else __wxAppCode__['lancer-async/components/flash-sale/index.wxml'] = $gwx14_XC_26( './lancer-async/components/flash-sale/index.wxml' );
	;__wxRoute = "lancer-async/components/flash-sale/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/flash-sale/index.js";define("lancer-async/components/flash-sale/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Objectvalues");var a=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/objectWithoutProperties"),o=require("../../utils/utils.js"),s=require("../../utils/bu-venue.js"),c=require("../../utils/url-format.js"),l=["countdown"],d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),u={daocan:"DAOCAN_DEAL",tuanhaohuo:"SKU_MALL",maicai:"SKU_LINGSHOU",super_market:"SPU_SHANGOU",liren:"DAOZONG_DEAL",menpiao:"LVYOU_MENPIAO_DEAL",youxuan:"SKU_YOUXUAN",xiuyu:"DAOZONG_DEAL",food:"SPU_WAIMAI"},h={cardMC:"b_group_lkm9sv78_mc",cardMV:"b_group_lkm9sv78_mv",watchMoreMC:"b_group_lbl1e568_mc",watchMoreMV:"b_group_lbl1e568_mv"},b="lancer_flash_sale_render",f="lancer_flash_sale_navigate";function g(t,e){var a=t.getFullYear().toString(),r=(t.getMonth()+1).toString(),i=t.getDate().toString();return"".concat(a).concat(e).concat(v(r,2)).concat(e).concat(v(i,2))}function p(t,e,a){return t>m(e)&&t<m(a)}function m(t){return new Date(Date.parse(t)).getTime()}function v(t,e){var a=String(t);return a.length<e&&(a="0"+a),a}Component({properties:{strategyId:String,background:{type:String,value:"#fff"},floorList:Array,supplyConfig:Object,lancer:Object},data:{list:[],floorDataList:{},noData:!1},methods:{initLazyLoadObserver:function(t){var e=this;this[t.modeId]=this.createIntersectionObserver().relativeToViewport({bottom:100}),this.disconnectList.push(t.modeId),this[t.modeId].observe(".floor-container-".concat(t.tabId),(function(a){a&&a.intersectionRatio>0&&(e.allFloorDataList[t.tabId]||e.getTabDataList(t),e.disconnectObserver(t.modeId))}))},disconnectObserver:function(t){this[t]&&this[t].disconnect(),this[t]=null},handlePageOptions:function(t){var e=t.tabId,a=t.uuid,r=void 0===a?"":a,i=t.lat,n=t.lng,o=t.cityId,s={};r&&(s.uuid=r),i&&n&&o&&(s.lat=i,s.lng=n,s.cityId=o),this.requestParams=s,this.insterTab=e},getSort:function(){var t=this,e=this.data.floorList;if(!this.insterTab)return e;var a=e.findIndex((function(e){var a=e.tabArray;return(void 0===a?[]:a).findIndex((function(e){return e.tabId===t.insterTab}))>-1}));if(-1===a)return e;var r=e.splice(a,1);return[].concat(r,e)},getFloorList:function(){var t=this,e=this.getSort(),a=[];e.forEach((function(e,r){var o=e.floorName,s=e.sameModuleIndex,c=e.headerImage,d=e.tabArray,u=void 0===d?[]:d,h=t.getCurrentTab(u);if(h&&h.tabId){var b=h.countdown,f=n(h,l);a.push(i(i({modeId:"baopin".concat(r),floorName:o,index:r,sameModuleIndex:s,headerImage:c},f),{},{countdown:t.getCountDown(b)}))}})),a.length?this.setData({list:a},(function(){a.forEach((function(e){return t.initLazyLoadObserver(e)}))})):this.setData({noData:!0})},getCountDown:function(t){return t?{notiTimes:[{notiTime:t}],copywriting:"距结束 {time}",fontSize:11,fontWeight:400,color:"#F73000"}:null},getCurrentTab:function(t){if(!Array.isArray(t))return null;for(var e,a=0;a<t.length;a++){var i=t[a],n=i.tabId,o=i.countdown;if(!o){e={tabId:n,tabIndex:a,countdown:null};break}var s=r(o,2),c=s[0],l=s[1],d=g(new Date(this.serverTime),"/"),u="".concat(d," ").concat(c),h="".concat(d," ").concat(l);if(p(this.serverTime,u,h)){e={tabId:n,tabIndex:a,countdown:[u,h]};break}}return e},getInsterData:function(t){var e=this.options,a=e.buItem,r=e.tabId,i={};if(a&&t===r)try{var n=JSON.parse(decodeURIComponent(a)),o=n.id,s=void 0===o?"":o,c=n.a,l=void 0===c?"":c,d=n.p;i={"forceItems[0].itemId":s,"forceItems[0].aggItemType":l,"forceItems[0].poiId":void 0===d?"":d}}catch(t){console.error("处理强插数据失败",decodeURIComponent(a))}return i},getTabDataList:function(t){var e=this,r=t.sameModuleIndex,n=t.tabId,o=t.tabIndex,c=this.getInsterData(n);(0,s.getVenueData)(i(i(i({},this.requestParams),c),{},{scene:"BaopinActivityArea",activityId:this.data.strategyId,sameModuleIndex:r,"bizData[selectionDate]":g(new Date(this.serverTime),""),"bizData[requestTargetIdList]":n})).then((function(t){if(t&&t.data){var r=t.data,i=r.code,s=r.data;0===i&&s&&s[0]?(e.allFloorDataList[n]={clickTime:0,list:e.formatTabDataList(n,o,s[0])},e.setTabData(n,"init")):(e.allFloorDataList[n]={clickTime:0,list:[]},e.setData(a({},"floorDataList.".concat(n),{noData:!0,list:[]})))}Object.keys(e.allFloorDataList).filter((function(t){return!e.allFloorDataList[t]||0===e.allFloorDataList[t].list.length})).length===e.data.list.length&&e.setData({noData:!0})}))},getFloorInfo:function(t){return this.data.list.find((function(e){return e.tabId===t}))||{floorName:"",index:-999}},formatTabDataList:function(t,e,a){var r=a.biz,i=a.globalId,n=a.itemResponseList,o=this.data.supplyConfig.firstCardNumber,l=this.getFloorInfo(t),d=l.floorName,h=l.index,b=[],f=[];return n&&n.length>2?(n.forEach((function(a,n){if(a){a.biz||(a.biz=r);var l=u[a.biz],g=a.iUrl,p=a.itemName,m=a.extension,v=a.buVenueBuried,I=a.sellableTotalInventory,D=a.promotionPrice,T=a.saleCount,L=a.mge,y=m||{},x=y.wishNum,_=y.movieScore,O=v||{},w=O.trace,A=O.itemId,C=O.itemType,M=O.buCode,F=O.supplyActivityId,P=O.supplyTags,S=T>0?T>9999?"1w+":T:0,R=(0,s.formatCardImgUrl)(a.imageUrl,232,178),N=(0,s.getItemSubTitle)(a),k=(0,s.getFormatMarketTag)(a),U=(0,s.getPresentPrice)(a),q=(0,s.getDiscount)(a),V=(0,s.getOriginPrice)(a),j=(0,s.getSaleCountUnit)(a,"baopinFloor"),z=(0,s.getBuTag)(a),E=(0,c.getWxUrl)(C||l,g,"3470"),B="".concat(0===parseFloat(D)?0:U[0]).concat(U[1]?"."+U[1]:""),W={itemName:p,subTitle:N,imageUrl:R,saleCount:S,formatMarketTag:k,formatOriginPrice:V,formatPresentPrice:U,formatSheng:q,saleCountUnit:j,bizType:r,buTag:z,movieScore:_,wishNum:x,price:B,wxUrl:E,sellableTotalInventory:I<500&&I>0?"仅剩".concat(I,"份"):"秒杀价"};b.push(W),f.push({params:{bu:r,bu_code:M||-999,global_id:i,label_index:h,label_name:d,item_id:A,item_index:n,item_type:C||l||-999,tab_id:t,tab_index:e,trace:w||-999,view_type:n>o-1?1:0,supply_activity_id:F,supply_choose_id:P,supply_mge:L},hasReport:!1})}})),this.lxAllTabDataList[t]=f,b):[]},setTabData:function(t,e){var r=this,i=this.data.supplyConfig,n=i.firstCardNumber,s=i.loadCardNumber,c=i.clickLimit,l=void 0===c?0:c,d=this.allFloorDataList[t].list||[],u=d.length,h=(this.data.floorDataList[t]?this.data.floorDataList[t].list:[]).length,f="init"===e?n:s,g=d.slice(0,f+h),p=!(!(l<=0)&&this.allFloorDataList[t].clickTime>=l)&&u-f-h>0;o.ptReport.recordAction(b,{type:"render",tags:{pageId:this.getPageId()}}),this.setData(a({},"floorDataList.".concat(t),{noData:0===g.length,list:g,watchMore:p}),(function(){if(r.reduceRenderPoint(),r.initCardObserver(),"init"===e&&p){var a=r.getFloorInfo(t);r.initBtnObserver(a)}}))},initBtnObserver:function(t){var e=this;this[t.modeId]=this.createIntersectionObserver().relativeToViewport({bottom:-10}),this.disconnectList.push(t.modeId),this[t.modeId].observe(".more-btn-box-".concat(t.tabId),(function(a){if(a&&a.intersectionRatio>0){var r=t.floorName,i=t.index;e.lxReportFunc("MV","watchMoreMV",{label_index:i,label_name:r},!1),e.disconnectObserver(t.modeId)}}))},initCardObserver:function(){var t=this;this.cardObserver&&this.disconnectObserver("cardObserver"),this.cardObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:-10}),this.cardObserver.observe(".flash-sale-card-mv",(function(e){if(e&&e.intersectionRatio>0){var a=e.dataset||{},r=a.index,i=a.tab;if(t.lxAllTabDataList[i][r]){var n=t.lxAllTabDataList[i][r],o=n.hasReport,s=n.params;o||(t.lxReportFunc("MV","cardMV",s),t.lxAllTabDataList[i][r].hasReport=!0)}Object.values(t.lxAllTabDataList).every((function(t){return t&&t.every((function(t){return!(!t||!t.hasReport)}))||!1}))&&t.disconnectObserver("cardObserver")}}))},onClickCard:function(t){var e=this,a=(t&&t.currentTarget||{}).dataset,r=a.url,i=a.tab,n=a.index,s=this.lxAllTabDataList[i]&&this.lxAllTabDataList[i][n]||{};this.lxReportFunc("MC","cardMC",s.params,!0),this.pageJump(r,(function(t,a){var s=e.data,c=s.strategyId,l=s.lancer,d=(l&&l.getPageInfo&&l.getPageInfo()||{}).pageId,u=e.allFloorDataList[i]?e.allFloorDataList[i].list[n]:{},h=JSON.stringify({tabId:i,cardIndex:n,card:u,pageId:d,strategyId:c,url:r,navigateToErr:t,switchTabErr:a});(0,o.msgReport)({content:h,sec_category:"限时抢卡片跳转失败"})}))},onClickWatchMoreBtn:function(t){var e=t.currentTarget.dataset.tabId,a=(this.allFloorDataList[e]||{}).clickTime,r=void 0===a?0:a;this.allFloorDataList[e].clickTime=r+1,this.setTabData(e,"watchMore");var i=this.getFloorInfo(e),n=i.floorName,o=i.index;this.lxReportFunc("MC","watchMoreMC",{label_index:o,label_name:n},!0)},pageJump:function(t,e){o.ptReport.recordAction(f,{type:"navigate",tags:{pageId:this.getPageId()}}),d.navigateTo({url:t,fail:function(a){d.switchTab({url:t,fail:function(t){d.hideLoading(),d.hideToast(),d.showToast({title:"页面跳转失败",icon:"none",duration:1e3}),e&&e(a,t)}})}})},countDownOut:function(){var a=this;setTimeout(e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.initDate();case 1:case"end":return t.stop()}}),e)}))),800)},initDate:function(){var a=this;return e(t().mark((function e(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,o.getServerTime)();case 2:r=t.sent,a.serverTime=r,a.getFloorList(a.options),a.setData({serverTime:r});case 6:case"end":return t.stop()}}),e)})))()},getCid:function(){if(this.cid)return this.cid;var t=this.data.lancer,e=(t&&t.getPageInfo()||{}).cid;return this.cid=e,this.cid},lxReportFunc:function(t,e,a){var r=arguments.length>3&&void 0!==arguments[3]&&arguments[3],i=this.getCid(),n=h[e],s="group";(0,o.lxReport)({type:t,cid:i,bid:n,valLab:a,category:s,options:{cid:i,category:s},tag:r,ctx:this})},getPageId:function(){if(!this.pageId){var t=this.data.lancer,e=(t&&t.getPageInfo&&t.getPageInfo()||{}).pageId;this.pageId=e}return this.pageId},reduceRenderPoint:function(){o.ptReport.reduceAction(b,{type:"render",val:1})}},created:function(){},attached:function(){var a=this;return e(t().mark((function e(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.allFloorDataList={},a.disconnectList=[],a.lxAllTabDataList={},r=(0,o.getPageOptions)(),a.options=r,a.handlePageOptions(r),a.initDate();case 7:case"end":return t.stop()}}),e)})))()},detached:function(){var t=this;this.disconnectList.map((function(e){t.disconnectObserver(e)})),this.disconnectObserver("cardObserver")}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/flash-sale/index.js'});require("lancer-async/components/flash-sale/index.js");$gwx14_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_27 || [];
function gz$gwx14_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'floatBlock']])
Z([3,'_div float-component-wrap'])
Z([[7],[3,'closebutton']])
Z([3,'closeFloatBlock'])
Z([3,'_img'])
Z([[6],[[7],[3,'closeconfig']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_27=true;
var x=['./lancer-async/components/float-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_27_1()
var fWK=_v()
_(r,fWK)
if(_oz(z,0,e,s,gg)){fWK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',1,e,s,gg)
var oZK=_n('slot')
_(cXK,oZK)
var hYK=_v()
_(cXK,hYK)
if(_oz(z,2,e,s,gg)){hYK.wxVkey=1
var c1K=_mz(z,'image',['bindtap',3,'class',1,'src',2],[],e,s,gg)
_(hYK,c1K)
}
hYK.wxXCkey=1
hYK.wxXCkey=3
_(fWK,cXK)
}
fWK.wxXCkey=1
fWK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/float-container/index.wxml'] = [$gwx14_XC_27, './lancer-async/components/float-container/index.wxml'];else __wxAppCode__['lancer-async/components/float-container/index.wxml'] = $gwx14_XC_27( './lancer-async/components/float-container/index.wxml' );
	;__wxRoute = "lancer-async/components/float-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/float-container/index.js";define("lancer-async/components/float-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),t=function(e,t){return e?t+"%":t+"rpx"};Component({data:{floatBlock:!0,HEIGHT:"",WIDTH:"",X:"",Y:"",CLOSECONFIG:""},properties:{bfb:{type:Boolean,value:!1},width:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({WIDTH:n})}},height:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({HEIGHT:n})}},position:{type:String,value:"mid-mid"},offsetx:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({X:n})}},offsety:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({Y:n})}},zindex:{type:Number,value:999},closebutton:{type:Boolean,value:!1},closeconfig:{type:Object,observer:function(e){e.WIDTH=t(this.data.bfb,e.width),e.HEIGHT=t(this.data.bfb,e.height),e.LEFT=t(this.data.bfb,e.left),e.TOP=t(this.data.bfb,e.top),this.setData({CLOSECONFIG:e})}},autoclosebutton:{type:Boolean,value:!1},autocloseconfig:{type:Object,value:{timeNone:0,screenNone:"0.5"}},lancer:Object},screenNoneFlag:null,closeScreenHeight:0,attached:function(){var t=this;e.getSystemInfo({success:function(e){var n=e&&e.windowHeight||600,o=Number(t.data.autocloseconfig.screenNone);t.closeScreenHeight=o*n}})},detached:function(){clearTimeout(this.screenNoneFlag),this.screenNoneFlag=null,this.data.lancer.event.off("PAGE_SCROLL",this.listen)},ready:function(){this.data.autoclosebutton&&this.autoNone()},methods:{closeFloatBlock:function(){this.data.lancer.event.off("PAGE_SCROLL",this.listen),this.screenNoneFlag&&(clearTimeout(this.screenNoneFlag),this.screenNoneFlag=null),this.setData({floatBlock:!1})},autoNone:function(){var e=this,t=this.data.autocloseconfig,n=t.timeNone,o=t.screenNone;n&&n>0&&setTimeout((function(){e.closeFloatBlock()}),1e3*n),this.listen=this.checkAutoScreenNone.bind(this),o&&this.data.lancer.event.on("PAGE_SCROLL",this.listen)},checkAutoScreenNone:function(e){var t=this;this.screenNoneFlag||(this.screenNoneFlag=setTimeout((function(){clearTimeout(t.screenNoneFlag),t.screenNoneFlag=null,e>t.closeScreenHeight&&t.closeFloatBlock()}),300))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/float-container/index.js'});require("lancer-async/components/float-container/index.js");$gwx14_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_28 || [];
function gz$gwx14_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_28=true;
var x=['./lancer-async/components/fps-animation/fpsAnimation.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_28_1()
var l3K=_v()
_(r,l3K)
if(_oz(z,0,e,s,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/fps-animation/fpsAnimation.wxml'] = [$gwx14_XC_28, './lancer-async/components/fps-animation/fpsAnimation.wxml'];else __wxAppCode__['lancer-async/components/fps-animation/fpsAnimation.wxml'] = $gwx14_XC_28( './lancer-async/components/fps-animation/fpsAnimation.wxml' );
	;__wxRoute = "lancer-async/components/fps-animation/fpsAnimation";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/fps-animation/fpsAnimation.js";define("lancer-async/components/fps-animation/fpsAnimation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/webp-enable.js");Component({properties:{url:{type:String,value:""},count:{type:String,value:72},width:{type:String,value:360},height:{type:String,value:300},duration:{type:String,value:.3},infinite:{type:String,value:"infinite"},delay:{type:Number,value:0},playState:{type:String,value:"paused"},show:{type:Boolean,value:!0}},data:{frameUrl:"",animationCycleCount:0,shouldContinueReport:!1,animationTimer:null},lifetimes:{attached:function(){console.log("come to fps");var t=this.data.url;if(t){var a=(0,e.webpEnabled)()?"".concat(t,".webp"):t;this.setData({frameUrl:a})}}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/fps-animation/fpsAnimation.js'});require("lancer-async/components/fps-animation/fpsAnimation.js");$gwx14_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_29 || [];
function gz$gwx14_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position:relative; width:100%; height:100%;'])
Z([3,'background'])
Z([3,'widthFix'])
Z([[7],[3,'backgroundImageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_29=true;
var x=['./lancer-async/components/game-background/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_29_1()
var t5K=_n('view')
_rz(z,t5K,'style',0,e,s,gg)
var e6K=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(t5K,e6K)
var b7K=_n('slot')
_(t5K,b7K)
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/game-background/index.wxml'] = [$gwx14_XC_29, './lancer-async/components/game-background/index.wxml'];else __wxAppCode__['lancer-async/components/game-background/index.wxml'] = $gwx14_XC_29( './lancer-async/components/game-background/index.wxml' );
	;__wxRoute = "lancer-async/components/game-background/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/game-background/index.js";define("lancer-async/components/game-background/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{backgroundImage:{type:String,value:"https://p0.meituan.net/travelcube/1bba21c4796f30d62faa14073f4c940e140499.jpg"}},attached:function(){this.init()},methods:{init:function(){var e=this.checkBackgroundImage();this.setData({backgroundImageUrl:e})},checkBackgroundImage:function(){var e=this.data.backgroundImage;if(e&&this.checkImage(e))return e;return""},checkImage:function(e){return e.indexOf(".png")>-1||e.indexOf(".jpg")>-1||e.indexOf(".webp")>-1}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/game-background/index.js'});require("lancer-async/components/game-background/index.js");$gwx14_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_30 || [];
function gz$gwx14_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'width: 100%;'])
Z([[7],[3,'btnVisible']])
Z([3,'copy'])
Z([[6],[[7],[3,'btnOptions']],[3,'image']])
Z([a,[3,'width: '],[[6],[[7],[3,'btnOptions']],[3,'width']],[3,'rpx; height: '],[[6],[[7],[3,'btnOptions']],[3,'height']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_30=true;
var x=['./lancer-async/components/game-copy-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_30_1()
var x9K=_n('view')
_rz(z,x9K,'style',0,e,s,gg)
var fAL=_n('slot')
_(x9K,fAL)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,1,e,s,gg)){o0K.wxVkey=1
var cBL=_mz(z,'image',['bindtap',2,'src',1,'style',2],[],e,s,gg)
_(o0K,cBL)
}
o0K.wxXCkey=1
o0K.wxXCkey=3
_(r,x9K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/game-copy-text/index.wxml'] = [$gwx14_XC_30, './lancer-async/components/game-copy-text/index.wxml'];else __wxAppCode__['lancer-async/components/game-copy-text/index.wxml'] = $gwx14_XC_30( './lancer-async/components/game-copy-text/index.wxml' );
	;__wxRoute = "lancer-async/components/game-copy-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/game-copy-text/index.js";define("lancer-async/components/game-copy-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{btnVisible:{type:Boolean,value:!0},btnOptions:{type:Object},copySuccessText:{type:String,value:""},copyFailText:{type:String,value:""},isReadyCopy:{type:Boolean,value:!1},defaultText:{type:String,value:""},lancer:{type:Object}},attached:function(){var e=this;this.data.lancer.event.on("onCipherReady",(function(t){e.onCipherReady(t)}))},methods:{copy:function(t){var a=this.data,i=a.cipher,n=a.defaultText,o=a.copySuccessText,c=a.copyFailText,p="";t&&t.target?p=i||n:t&&"string"==typeof t&&(p=t||n),e.setClipboardData({_mt:{sceneToken:"pt-a1f549cff7d11768"},data:p,success:function(){e.showToast({title:o,icon:"none",duration:2e3})},fail:function(){e.showToast({title:c,icon:"none",duration:2e3})}})},onCipherReady:function(e){console.log("父组件接收到的消息",e),e&&e.cipher&&(this.data.isReadyCopy&&this.copy(e.cipher),this.setData({cipher:e.cipher}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/game-copy-text/index.js'});require("lancer-async/components/game-copy-text/index.js");$gwx14_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_31 || [];
function gz$gwx14_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_31=true;
var x=['./lancer-async/components/game-create-cipher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/game-create-cipher/index.wxml'] = [$gwx14_XC_31, './lancer-async/components/game-create-cipher/index.wxml'];else __wxAppCode__['lancer-async/components/game-create-cipher/index.wxml'] = $gwx14_XC_31( './lancer-async/components/game-create-cipher/index.wxml' );
	;__wxRoute = "lancer-async/components/game-create-cipher/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/game-create-cipher/index.js";define("lancer-async/components/game-create-cipher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{isShow:{type:Boolean,value:!1},detail:{type:String,value:""},gameUrl:{type:String,value:""},gameAppid:{type:String,value:""},appCardTitle:{type:String,value:""},appCardImage:{type:String,value:""},lancer:{type:Object}},data:{cipher:""},ready:function(){this.data.gameUrl&&this.init()},methods:{init:function(){var e=this.data,a=e.gameUrl,r=e.appCardTitle,i=e.appCardImage,n=getCurrentPages(),o=n[n.length-1].options,p=this.formatUrlQuery(o),c="".concat(a).concat(p?"&"+p:"");console.log("🍉",p,"🍉",c);var d={biz:2,mtShareId:this.createMTShareId(4),title:r,image:i,url:c},s=this,l=this.data.lancer;this.requestCipher(d,(function(e){if(console.log("请求成功:::",e),e&&0===e.code&&e.data&&e.data.groupPw)l.event.emit("onCipherReady",{cipher:e.data.groupPw}),s.setData({cipher:e.data.groupPw});else{var a=e&&e.msg?e.msg:"请求出错";t.showToast({title:a,duration:2e3})}}))},requestCipher:function(e,a){t.request({url:"https://i.meituan.com/platform/g",method:"POST",data:e,header:{"content-type":"application/json"},success:function(t){t&&t.data&&"function"==typeof a&&a(t.data)}})},createMTShareId:function(t){for(var e=(new Date).getTime().toString(36),a="abcdefghijklmnopqrstuvwxyz0123456789",r=a.length,i=0;i<(t||4);i++)e+=a[Math.floor(Math.random()*r)];return e},formatUrlQuery:function(t){var e="";t&&(t.mgc_id||(t.mgc_id=this.data.gameAppid),e=Object.keys(t).map((function(e){return t[e]?e+"="+t[e]:""})).filter(Boolean).join("&"));return e}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/game-create-cipher/index.js'});require("lancer-async/components/game-create-cipher/index.js");$gwx14_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_32 || [];
function gz$gwx14_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'community-qrcode-traffic-wrapper'])
Z([3,'handleLongPress'])
Z([3,'handleClick'])
Z([3,'img-box'])
Z([3,'bgImage'])
Z([3,'widthFix'])
Z([[7],[3,'bgImage']])
Z([3,'qrCodeImg'])
Z([3,'true'])
Z([[7],[3,'qrCodeImg']])
Z([a,[3,'width:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'width']],[1,100]],[3,'rpx;height:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'height']],[1,100]],[3,'rpx;top:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'top']],[1,100]],[3,'rpx; left:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'left']],[1,100]],[3,'rpx; right:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'right']],[1,100]],[3,'rpx;bottom:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'bottom']],[1,100]],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_32=true;
var x=['./lancer-async/components/gfe-community-qrcode-increase-traffic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_32_1()
var cEL=_n('view')
_rz(z,cEL,'class',0,e,s,gg)
var oFL=_mz(z,'view',['bindlongpress',1,'bindtap',1,'class',2],[],e,s,gg)
var lGL=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oFL,lGL)
_(cEL,oFL)
var aHL=_mz(z,'image',['class',7,'showMenuByLongpress',1,'src',2,'style',3],[],e,s,gg)
_(cEL,aHL)
_(r,cEL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/gfe-community-qrcode-increase-traffic/index.wxml'] = [$gwx14_XC_32, './lancer-async/components/gfe-community-qrcode-increase-traffic/index.wxml'];else __wxAppCode__['lancer-async/components/gfe-community-qrcode-increase-traffic/index.wxml'] = $gwx14_XC_32( './lancer-async/components/gfe-community-qrcode-increase-traffic/index.wxml' );
	;__wxRoute = "lancer-async/components/gfe-community-qrcode-increase-traffic/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/gfe-community-qrcode-increase-traffic/index.js";define("lancer-async/components/gfe-community-qrcode-increase-traffic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,n=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),s=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),u=["url"],c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),l=getApp(),g=l.Lancer.config,d={meituan:"gh_870576f3c6f9",waimai:"gh_72a4eb2d4324",youxuan:"gh_84b9766b95bc"};Component({properties:{bgImage:String,mtWXAppSwitch:Boolean,wxRedirectPath:String,wxAppOpenMode:String,qrCodeImageConfig:Object,defaultQRCodeImage:String,lancer:Object},data:{qrCodeImg:"",tracking:{demo_title:"埋点信息",demo_index:"埋点信息"},target:"meituan"},attached:function(){var e=this;return r(i().mark((function t(){var n,o,r,s,u,c;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=getCurrentPages(),o=n[n.length-1]||{},console.log("page.options>>>>",o.options),t.next=5,e.login();case 5:return r=t.sent,t.next=8,e.getLocation();case 8:if(s=t.sent,u=o.options.dtc_utm_source||"shanghai__qinzi",e.userInfo=r,e.location=s,e.utm_source=u,e.isMmp()){t.next=20;break}return t.next=16,l.getWxIds();case 16:c=t.sent,e.unionid=c.unionId,t.next=21;break;case 20:e.unionid="";case 21:return console.log("userInfo>>>>>>>",r),console.log("location>>>>>>>",s),t.next=25,e.getQRImage();case 25:console.log("before moduleView >>>>",e.utm_source),e.isMmp()?(a.default.moduleView("b_zns6kphg",{dtc_utm_source:e.utm_source}),e.mtWXAppSwitch&&"1"==e.wxAppOpenMode&&e.jump()):a.default.moduleView("b_zns6kphg",{dtc_utm_source:e.utm_source,unionid:e.unionid});case 27:case"end":return t.stop()}}),t)})))()},methods:{login:function(){var e=this;return r(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){if(e.isMmp())l.loginSdk.login().then((function(e){console.log("mmp login>>>>>>",e),t(e)}));else{var n=getCurrentPages(),o=n[n.length-1]||{};if(o&&o.options&&o.options.token)t({token:o.options.token});else{if(!l.login)return void t({});l.login((function(){if(l.globalData){var e=l.globalData,n=e.uuid,o=e.userId,i=e.token;t({uuid:n,userId:o,token:i})}t({})}))}}})));case 1:case"end":return t.stop()}}),t)})))()},getRequestData:function(){var e,t,n;return t=this.getSource(),n=this.getPlatform(),e="".concat(this.getHost(),"/ziya/customer/dtc/get/qrcode"),console.log("unionid>>>>>>>>",this.unionid),{url:e,unionid:this.unionid,token:this.userInfo?this.userInfo.token:"",lat:this.location?this.location.lat:"",lng:this.location?this.location.lng:"",dtc_utm_source:this.utm_source,source:t,platform:n}},handleClick:function(){a.default.moduleClick("b_n9ee405s"),this.location?this.jump():console.error("getLocation fail")},getRedirectUrl:function(){var e=this.wxRedirectPath;return e&&(e=e.indexOf("?")>=0?"".concat(e,"&"):"".concat(e,"?"),this.userInfo?e+="lng=".concat(this.location.lng,"&lat=").concat(this.location.lat,"&dtc_utm_source=").concat(this.utm_source,"&token=").concat(this.userInfo.token):e+="lng=".concat(this.location.lng,"&lat=").concat(this.location.lat,"&dtc_utm_source=").concat(this.utm_source),console.log("basePath>>>>",this.wxRedirectPath)),e},jump:function(){if(this.isMmp()){var e=this.getRedirectUrl(),t=d[this.data.target];console.log(">>>>>>>>>>>>>>>>>location>>>>>>>>>>>",this.location),console.log("redirectPath>>>>>",e),t&&e?c.navigateToMiniProgram&&c.navigateToMiniProgram({platform:"wx",appId:t,path:e}):console.error("redirect path is empty")}},getQRImage:function(){var e=this.getRequestData(),t=e.url,i=o(e,u),r=this.getEnv(),s=this,l={url:t,data:i};"test"===r&&(l.header={},l.header.swimlane="liruiqi05-umjmt"),c.request(n(n({},l),{},{success:function(e){console.log("res",e);var t=e.data;200===t.code&&t.result?s.setData({qrCodeImg:t.result.qrCodeUrl}):s.setData({qrCodeImg:s.defaultQRCodeImage}),a.default.moduleView("b_in4k1yow")},fail:function(){console.error("get getQRImage fail"),s.setData({qrCodeImg:s.defaultQRCodeImage})}}))},getEnv:function(){var e,t=this.properties.lancer.pageInfo.pageId,n=void 0===t?"":t;return"preview"===g.env.renderType?e="local":n.indexOf("test")>=0?e="test":n.indexOf("staging")>=0&&(e="staging"),e||"prod"},isMmp:function(){return"undefined"!=typeof mmp},getLocation:function(){return new Promise((function(e){s.getLocation().then((function(t){console.log("location",t),e({lat:t.latitude,lng:t.longitude})}))}))},getSource:function(){var e="mt_minip";return this.isMmp()&&(e="mt_app"),e},getPlatform:function(){var e=2;return this.isMmp()&&"group"===mmp.getSystemInfoSync().app&&(e=2),e},getHost:function(){var e="https://m.dianping.com",t=this.getEnv(),n=this.getPlatform();return 2==n?"test"===t?e="https://test-g.meituan.com":"prod"==t&&(e="https://m.dianping.com"):1==n&&("test"===t?e="https://m.51ping.com":"prod"==t&&(e="https://m.dianping.com")),e},handleLongPress:function(){a.default.moduleClick("b_kcmnsvp0")}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/gfe-community-qrcode-increase-traffic/index.js'});require("lancer-async/components/gfe-community-qrcode-increase-traffic/index.js");$gwx14_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_33 || [];
function gz$gwx14_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_33=true;
var x=['./lancer-async/components/grid-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_33_1()
var eJL=_v()
_(r,eJL)
var bKL=function(xML,oLL,oNL,gg){
var cPL=_n('base-component')
_rz(z,cPL,'tree',2,xML,oLL,gg)
_(oNL,cPL)
return oNL
}
eJL.wxXCkey=4
_2z(z,0,bKL,e,s,gg,eJL,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/grid-container/index.wxml'] = [$gwx14_XC_33, './lancer-async/components/grid-container/index.wxml'];else __wxAppCode__['lancer-async/components/grid-container/index.wxml'] = $gwx14_XC_33( './lancer-async/components/grid-container/index.wxml' );
	;__wxRoute = "lancer-async/components/grid-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/grid-container/index.js";define("lancer-async/components/grid-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2");Component({properties:{talign:String,tree:Array,lancer:Object},data:{elements:[]},attached:function(){},detached:function(){},ready:function(){var t=this;this.createSelectorQuery().selectAll(".grid-container").boundingClientRect((function(e){if(e&&e.length>0){var n=t.init(),r=n.elements,i=n.totalPadding,a=n.numOfPart,c=e[0].width,o=(c=c-i>0?c-i:0)/a;r.map((function(t){t.width=t.width*o})),t.setData({elements:r})}})).exec()},methods:{init:function(){var e=this.data.tree,n=0,r=0,i=(e||[]).map((function(e){var i=e||{},a=i.slots,c=i.props,o=(a&&a[0]||{}).children,d=void 0===o?[]:o,l=c||{},s=l.width,h=l.padding||{},p=h.top,u=h.right,m=h.bottom,f=h.left;return n+=f+u,r+=s,t(t({},c),{},{weight:s,paddingStr:"".concat(p,"rpx ").concat(u,"rpx ").concat(m,"rpx ").concat(f,"rpx"),children:d})}));return{totalPadding:n,numOfPart:r,elements:i}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/grid-container/index.js'});require("lancer-async/components/grid-container/index.js");$gwx14_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_34 || [];
function gz$gwx14_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-bg'])
Z([3,'groupIndex'])
Z([3,'groupItem'])
Z([[7],[3,'myGroups']])
Z([3,'gotoDetail'])
Z([3,'scroll-group'])
Z([[7],[3,'groupIndex']])
Z([[6],[[7],[3,'groupItem']],[3,'status']])
Z([3,'scroll-wrap'])
Z([3,'true'])
Z([3,'index'])
Z([3,'assistItem'])
Z([[6],[[7],[3,'groupItem']],[3,'assistList']])
Z([3,'help-avatar'])
Z([[2,'||'],[[6],[[7],[3,'assistItem']],[3,'avatar']],[[7],[3,'defaultAvatar']]])
Z([[7],[3,'needRetryBtn']])
Z([[2,'&&'],[[7],[3,'requestMyGroups']],[[2,'==='],[[6],[[7],[3,'myGroups']],[3,'length']],[1,0]]])
Z([[7],[3,'loadingMy']])
Z([[2,'&&'],[[7],[3,'noMoreMy']],[[2,'>'],[[6],[[7],[3,'myGroups']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_34=true;
var x=['./lancer-async/components/group-fission-record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_34_1()
var oRL=_n('view')
_rz(z,oRL,'class',0,e,s,gg)
var aVL=_v()
_(oRL,aVL)
var tWL=function(bYL,eXL,oZL,gg){
var o2L=_mz(z,'view',['bindtap',4,'class',1,'data-index',2,'data-status',3],[],bYL,eXL,gg)
var f3L=_mz(z,'scroll-view',['class',8,'scrollX',1],[],bYL,eXL,gg)
var c4L=_v()
_(f3L,c4L)
var h5L=function(c7L,o6L,o8L,gg){
var a0L=_mz(z,'image',['class',13,'src',1],[],c7L,o6L,gg)
_(o8L,a0L)
return o8L
}
c4L.wxXCkey=4
_2z(z,12,h5L,bYL,eXL,gg,c4L,'assistItem','index','')
_(o2L,f3L)
_(oZL,o2L)
return oZL
}
aVL.wxXCkey=4
_2z(z,3,tWL,e,s,gg,aVL,'groupItem','groupIndex','')
var cSL=_v()
_(oRL,cSL)
if(_oz(z,15,e,s,gg)){cSL.wxVkey=1
}
else{cSL.wxVkey=2
var tAM=_v()
_(cSL,tAM)
if(_oz(z,16,e,s,gg)){tAM.wxVkey=1
}
tAM.wxXCkey=1
}
var oTL=_v()
_(oRL,oTL)
if(_oz(z,17,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(oRL,lUL)
if(_oz(z,18,e,s,gg)){lUL.wxVkey=1
}
cSL.wxXCkey=1
oTL.wxXCkey=1
lUL.wxXCkey=1
_(r,oRL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/group-fission-record/index.wxml'] = [$gwx14_XC_34, './lancer-async/components/group-fission-record/index.wxml'];else __wxAppCode__['lancer-async/components/group-fission-record/index.wxml'] = $gwx14_XC_34( './lancer-async/components/group-fission-record/index.wxml' );
	;__wxRoute = "lancer-async/components/group-fission-record/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/group-fission-record/index.js";define("lancer-async/components/group-fission-record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),s=require("../../utils/utils.js").formateDate,i=getApp(),r="https://i.meituan.com/api/groupfission/joinActivityList",o="https://p0.meituan.net/travelcube/020c9fffd51208b5cb2f8621d2611f572833.png";Component({properties:{lancer:Object},data:{myGroups:[],loadingMy:!1,noMoreMy:!1,requestMyGroups:!1,defaultAvatar:"https://p0.meituan.net/travelcube/095d500a251fa0b42d9cd50ed4b5e17210472.png@78w_78h_80q",needRetryBtn:!1},attached:function(){var e=getCurrentPages(),t=e[e.length-1]||{},a=this,s=t.onPullDownRefresh;t.onPullDownRefresh=function(e){s.call(this,e),n.stopPullDownRefresh()};var i=t.onReachBottom;t.onReachBottom=function(e){i.call(this,e),a.reachBottom()}},detached:function(){this.moduleObserver&&this.moduleObserver.disconnect()},ready:function(){var e=getCurrentPages(),t=(e[e.length-1]||{}).options.activityId;this.activityId=t,this.requestPageNum=1,this.eleNumInOnePage=20,this.requestData(r),n.hideShareMenu(),this.reportActId=[],this.sendReport("PV")},methods:{requestData:function(e){var t=this;this.setData({loadingMy:!0,noMoreMy:!1}),this.getGroup(e).then((function(e){if(e){var n=e||{},a=n.totalPage,s=n.joinActivityList;if(t.requestPageNum&&t.requestPageNum>a)t.setData({loadingMy:!1,requestMyGroups:!0,noMoreMy:!0,needRetryBtn:!1});else if(s&&s.length>0){var i=s.map((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.issueTime,a=e.assistList,s=void 0===a?[]:a,i=e.status,r=e.needCount,o={assistList:t.handleAssistList(s,r),createTime:t.handleTime(n),status:i};return 3===i||4===i?(o.success=!0,o.statusText=4===i?"邀请任务成功，奖励已发放":"奖励发放异常，请联系群内工作人员领取",o.awardDetail=4===i?"查看奖励 >":""):2!==i&&1!==i||(o.success=!1,o.statusText=1===i?"邀请任务进行中":"任务已结束",o.awardDetail=""),o})),r=t.data.myGroups;t.setData({myGroups:r.concat(i),loadingMy:!1,requestMyGroups:!0,needRetryBtn:!1},(function(){t.intersectionObserver()})),t.requestPageNum++}else t.setData({loadingMy:!1,requestMyGroups:!0,noMoreMy:!0,needRetryBtn:!1})}else t.setData({loadingMy:!1,requestMyGroups:!0,noMoreMy:!0,needRetryBtn:!t.data.requestMyGroups})})).catch((function(e){console.log(e),t.setData({loadingMy:!1}),t.data.requestMyGroups?n.showToast({icon:"none",title:"请稍后再试~"}):t.setData({needRetryBtn:!0})}))},getGroup:function(e){var t=this;return new Promise((function(n,s){i.login((function(){var r=i.globalData.token;a.request({url:e,data:{activityId:+t.activityId,page:t.requestPageNum,size:t.eleNumInOnePage},header:{token:r},success:function(e){var t=e.data,a=t.code,i=t.data;0===a&&i?n(i):s()},fail:function(){s()}})}))}))},handleAssistList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=t-e.length,a=n>0?new Array(n).fill({avatar:o}):[];return e.concat(a)},handleTime:function(e){if(!e)return"";var t=new Date(e);return s(t)},gotoDetail:function(e){4==+(e.currentTarget&&e.currentTarget.dataset).status&&(n.navigateTo({url:"/pt-skyline/coupons/coupons"}),this.sendReport("MC","b_group_16gtbvzn_mc",{button_name:"查看奖励"}))},gotoActivity:function(){n.switchTab({url:"/index/pages/mt/mt"})},intersectionObserver:function(){var e=this;this.moduleObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.moduleObserver.observe(".scroll-group",(function(t){var n=(t||{}).dataset||{},a=n.status,s=n.index,i=e.reportActId.indexOf(s)>=0;4==+a&&t.intersectionRatio>0&&!i&&(e.reportActId.push(s),e.sendReport("MV","b_group_16gtbvzn_mv",{button_name:"查看奖励"}))}))},sendReport:function(n,a){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i="c_group_dj1j9wws",r={activity_id:this.activityId};switch(n){case"PV":var o={custom:e(e({},s),r)};t.lxSDK.pageView(i,o);break;case"MC":t.lxSDK.moduleClick(a,Object.assign(s,r),{cid:i});break;case"MV":t.lxSDK.moduleView(a,Object.assign(s,r),{cid:i})}},retry:function(){this.requestData(r)},reachBottom:function(){this.requestData(r)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/group-fission-record/index.js'});require("lancer-async/components/group-fission-record/index.js");$gwx14_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_35 || [];
function gz$gwx14_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrap'])
Z([3,'head-wrap'])
Z([3,'navBack'])
Z([3,'back-img'])
Z([3,'https://p0.meituan.net/travelcube/f03293f66873ba60e52e94e17f83de191077.png'])
Z([a,[3,'top:'],[[7],[3,'customTop']],[3,'px;']])
Z([3,'headImgLoaded'])
Z([3,'head-img'])
Z([3,'aspectFill'])
Z([[7],[3,'headImg']])
Z([3,'content-wrap'])
Z([[2,'==='],[[7],[3,'activityStatus']],[1,1]])
Z([[2,'==='],[[7],[3,'groupStatus']],[1,1]])
Z([[2,'==='],[[7],[3,'groupStatus']],[1,4]])
Z([[7],[3,'issueNewGroup']])
Z(z[14])
Z([[7],[3,'inviteList']])
Z([[6],[[7],[3,'item']],[3,'isDefault']])
Z([3,'littleBtnShare'])
Z([3,'invite-people-btn'])
Z([3,'share'])
Z([3,'invite-avatar'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'avatar']],[[7],[3,'defaultAvatar']]])
Z([3,'invite-avatar add-margin'])
Z(z[22])
Z([[2,'==='],[[7],[3,'activityStatus']],[1,2]])
Z([3,'enterGroup'])
Z([3,'qrcode-img'])
Z([[7],[3,'baredGroupUrl']])
Z([[2,'==='],[[7],[3,'activityStatus']],[1,5]])
Z([3,'inviter-avatar'])
Z([[2,'||'],[[7],[3,'avatar']],[[7],[3,'defaultAvatar']]])
Z([[7],[3,'inviterAssistList']])
Z(z[23])
Z(z[22])
Z([[7],[3,'showAwardPop']])
Z([[7],[3,'showInfoPop']])
Z([[7],[3,'showPoster']])
Z([3,'poster-img'])
Z([3,'aspectFit'])
Z([[7],[3,'posterImg']])
Z([a,[3,'width:'],[[7],[3,'posterImgWidth']],[3,'rpx;height:'],[[7],[3,'posterImgHeight']],[3,'rpx;bottom:'],[[7],[3,'posterBottom']],[3,'rpx;']])
Z([[7],[3,'showActivityLimitInfoPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_35=true;
var x=['./lancer-async/components/group-fission/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_35_1()
var fGM=_n('view')
_rz(z,fGM,'class',0,e,s,gg)
var cHM=_n('view')
_rz(z,cHM,'class',1,e,s,gg)
var hIM=_mz(z,'image',['bindtap',2,'class',1,'src',2,'style',3],[],e,s,gg)
_(cHM,hIM)
var oJM=_mz(z,'image',['bindload',6,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cHM,oJM)
_(fGM,cHM)
var cKM=_n('view')
_rz(z,cKM,'class',10,e,s,gg)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,11,e,s,gg)){oLM.wxVkey=1
var tOM=_v()
_(oLM,tOM)
if(_oz(z,12,e,s,gg)){tOM.wxVkey=1
}
else if(_oz(z,13,e,s,gg)){tOM.wxVkey=2
var ePM=_v()
_(tOM,ePM)
if(_oz(z,14,e,s,gg)){ePM.wxVkey=1
}
ePM.wxXCkey=1
}
else{tOM.wxVkey=3
var bQM=_v()
_(tOM,bQM)
if(_oz(z,15,e,s,gg)){bQM.wxVkey=1
}
bQM.wxXCkey=1
}
var oRM=_v()
_(oLM,oRM)
var xSM=function(fUM,oTM,cVM,gg){
var oXM=_v()
_(cVM,oXM)
if(_oz(z,17,fUM,oTM,gg)){oXM.wxVkey=1
var cYM=_mz(z,'button',['bindtap',18,'class',1,'openType',2],[],fUM,oTM,gg)
var oZM=_mz(z,'image',['class',21,'src',1],[],fUM,oTM,gg)
_(cYM,oZM)
_(oXM,cYM)
}
else{oXM.wxVkey=2
var l1M=_mz(z,'image',['class',23,'src',1],[],fUM,oTM,gg)
_(oXM,l1M)
}
oXM.wxXCkey=1
oXM.wxXCkey=3
oXM.wxXCkey=3
return cVM
}
oRM.wxXCkey=4
_2z(z,16,xSM,e,s,gg,oRM,'item','index','')
tOM.wxXCkey=1
}
var lMM=_v()
_(cKM,lMM)
if(_oz(z,25,e,s,gg)){lMM.wxVkey=1
var a2M=_mz(z,'image',['bindtap',26,'class',1,'src',2],[],e,s,gg)
_(lMM,a2M)
}
var aNM=_v()
_(cKM,aNM)
if(_oz(z,29,e,s,gg)){aNM.wxVkey=1
var t3M=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(aNM,t3M)
var e4M=_v()
_(aNM,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_mz(z,'image',['class',33,'src',1],[],x7M,o6M,gg)
_(o8M,c0M)
return o8M
}
e4M.wxXCkey=4
_2z(z,32,b5M,e,s,gg,e4M,'item','index','')
}
oLM.wxXCkey=1
oLM.wxXCkey=3
lMM.wxXCkey=1
lMM.wxXCkey=3
aNM.wxXCkey=1
aNM.wxXCkey=3
_(fGM,cKM)
_(r,fGM)
var bCM=_v()
_(r,bCM)
if(_oz(z,35,e,s,gg)){bCM.wxVkey=1
}
var oDM=_v()
_(r,oDM)
if(_oz(z,36,e,s,gg)){oDM.wxVkey=1
}
var xEM=_v()
_(r,xEM)
if(_oz(z,37,e,s,gg)){xEM.wxVkey=1
var hAN=_mz(z,'image',['class',38,'mode',1,'src',2,'style',3],[],e,s,gg)
_(xEM,hAN)
}
var oFM=_v()
_(r,oFM)
if(_oz(z,42,e,s,gg)){oFM.wxVkey=1
}
bCM.wxXCkey=1
oDM.wxXCkey=1
xEM.wxXCkey=1
xEM.wxXCkey=3
oFM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/group-fission/index.wxml'] = [$gwx14_XC_35, './lancer-async/components/group-fission/index.wxml'];else __wxAppCode__['lancer-async/components/group-fission/index.wxml'] = $gwx14_XC_35( './lancer-async/components/group-fission/index.wxml' );
	;__wxRoute = "lancer-async/components/group-fission/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/group-fission/index.js";define("lancer-async/components/group-fission/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r=require("../../utils/utils.js"),s=r.getMarsLocation,c=r.getFullPagePath,u=r.msgReport,p=require("../../../npm/@mtfe/wx-rc-finger/dist/finger.js"),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),d="https://i.meituan.com/api/groupfission",l="".concat(d,"/index"),g="".concat(d,"/groupInfo"),f="".concat(d,"/assist"),v="".concat(d,"/launchGroup"),m="".concat(d,"/channel"),w="".concat(d,"/poster"),I={3:{id:"3",title:"您已在群内",content:"您已在群内，不能为他人助力，前往活动",btnText:"前往"},4:{id:"4",title:"您已参加过活动",content:"您已参加活动，不能为他人助力，继续活动请进群",btnText:"前往"},6:{id:"6",title:"活动已结束",content:"活动已过参与时间，谢谢关注",btnText:"我知道了",cutout:!0},7:{id:"7",title:"奖品已领完",content:"活动太火爆了，下次再来吧",btnText:"我知道了",cutout:!0},8:{id:"8",title:"风险提示",content:"抱歉，该账号不符合活动参与资格",btnText:"我知道了"},9:{id:"9",title:"请稍后再试",btnText:"我知道了"},10:{id:"10",title:"活动参与异常",content:"请通过微信一键登录小程序后参与本次活动",btnText:"我知道了"},11:{id:"11",title:"参加活动已达上限",content:"感谢对本次活动的支持，欢迎关注更多活动",btnText:"查看活动记录"},a1:{id:"a1",title:"加载失败，请重试",btnText:"重试"},a2:{id:"a2",title:"系统繁忙，请稍后再试",btnText:"我知道了"}},b="fj6Z7QjPPvNVFOZwGaY9RElqkK9EwAVjzzh7ihkA3CE",y="ZuSQBJcpLW8G0FnUtYZLqzip0u1dYKeOHH-2r2aZIuY",P="L-qa5yx4N4ULyrwVind1UsciTP1FBFh5uQ34nrvQtBc",_=getApp();Component({properties:{lancer:Object},data:{activityStatus:1,inviteStatus:1,inWeChatGroup:!1,canAssist:!0,assistList:[],inviteList:[],awardProgress:{barWidth:0,percent:0},showAwardPop:!1,showInfoPop:!1,showPoster:!1,showActivityLimitInfoPop:!1,posterImg:"",posterImgWidth:646,posterImgHeight:925},pageLifetimes:{show:function(){!_.globalData.token&&this.tryLoginNum>0?this.navBack():this.initData()}},attached:function(){var t=getCurrentPages(),e=t[t.length-1]||{},n=e.options||{},o=n.groupId,i=n.activityId,r=n.lch,s=n.inviter;console.log("=========  groupId, activityId lch",o,i,r),this.inviteGroupId=o,this.activityId=i,this.lch=r,this.inviter=s,this.pagePath=c("/lancer-native/index",e.options),this.setData({defaultAvatar:"https://p0.meituan.net/travelcube/095d500a251fa0b42d9cd50ed4b5e17210472.png@78w_78h_80q"}),this.setCustom(),this.tryNum=0,this.tryLoginNum=0,this.trans3To1=!1,this.trans4To2=!1,this.didPerfReport=!1,this.componentAttachedTimestamp=Date.now();var u=this,p=e.onShareAppMessage;e.onShareAppMessage=function(t){return p.call(this,t),u.shareAppMessage()};var h=e.onPullDownRefresh;e.onPullDownRefresh=function(t){h.call(this,t),u.pullDownRefresh(),a.stopPullDownRefresh()}},ready:function(){!_.globalData.token&&this.tryLoginNum>0?this.navBack():this.initData()},methods:{initData:function(){var t=this;return o(e().mark((function o(){var i,r,s,c,u,p,h,d,l,g,f,v,m,w,b,y,P,_,k,D,T,R,A,S,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([t.getActivityData(),t.getInviteInfo()]);case 2:if(i=e.sent,r=n(i,2),s=r[0],c=r[1],s&&c){e.next=15;break}return a.hideLoading(),t.tryNum++,u=t.tryNum>3?"a2":"a1",t.setData({showInfoPop:!0,infoPopupContent:I[u]}),t.errorReport({sec_category:"社群裂变-主接口数据异常",content:t.activityId}),e.abrupt("return");case 15:t.tryNum=0;case 16:(p=s||{}).code,h=p.data,l=(d=h||{}).activityInfo,d.groupInfo,g=d.wechatGroupInfo,v=(f=l||{}).startTime,m=f.endTime,w=f.headImg,b=f.needCount,y=f.shareTitle,P=f.shareImg,_=f.inviteDesc,k=f.joinCount,D=f.stock,R=(T=g||{}).groupUrl,A=T.baredGroupUrl,t.shareTitle=y,t.shareImg=P,t.activityNotRunning=!1,t.activityLackAward=!1,S=t.calStatus(s,c),x=t.formatActivityTime(v,m),t.setData({headImg:w,needCount:b,groupUrl:R,baredGroupUrl:A,activityStatus:S,activityDuration:x,inviteDesc:_,joinCount:k,stock:D},(function(){t.perfReport({timestamp:Date.now()})})),t.handleStatus(s,c);case 28:case"end":return e.stop()}}),o)})))()},getActivityData:function(){var t=this;return o(e().mark((function n(){var i,r,s,c;return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.tryLoginNum++,i=t.activityId,n.next=4,t.getLonLat().catch((function(){return{}}));case 4:return r=n.sent,s=r.latitude,c=r.longitude,n.abrupt("return",new Promise((function(n){_.login(o(e().mark((function o(){var r,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a.showLoading(),r=_.globalData.token,e.next=4,t.getRiskParams();case 4:u=e.sent,h.request({url:l,method:"POST",data:{activityId:i,riskParams:u,latitude:s,longitude:c},header:{token:r},useSign:!0,useSignAndSiua:!0}).then((function(t){var e=t.data,o=e.code,i=e.data;a.hideLoading(),0===o&&i?n({code:o,data:i}):n()})).catch((function(){a.hideLoading(),n()}));case 6:case"end":return e.stop()}}),o)}))))})));case 8:case"end":return n.stop()}}),n)})))()},getInviteInfo:function(){var t=this;return this.inviteGroupId?new Promise((function(e){_.login((function(){var n=_.globalData.token;h.request({url:g,data:{groupId:""+t.inviteGroupId},header:{token:n}}).then((function(t){var n=t.data,o=n.code,i=n.data;if(0===o&&i){var a=i.groupInfo,r=i.mine,s=i.canAssist;e({groupInfo:a,mine:r,canAssist:s,code:0,inviteStatus:r?1:2})}else 1006===o?e({code:1006}):2012===o?e({code:2012}):e()})).catch((function(){e()}))}))})):new Promise((function(t){t({code:0,groupInfo:{},mine:!1,canAssist:!1,inviteStatus:1})}))},calStatus:function(t,e){var n=t||{},o=n.code,i=void 0===o?0:o,a=n.data,r=void 0===a?{}:a,s=r.wechatGroupInfo.inGroup,c=void 0!==s&&s,u=r.groupInfo,p=void 0===u?{}:u,h=r.activityInfo,d=(void 0===h?{}:h)||{},l=d.state,g=d.stock,f=(p||{}).status,v=e||{},m=v.inviteStatus,w=v.canAssist,I=v.code,b=0===l,y=g<=0;return 1006===i||1006===I?8:2012===i||2012===I?10:1===m?b?3===f||4===f?(this.activityNotRunning=!0,1):6:y?3===f||4===f?1:7:c?1:2:2===m?c?b?6:y?7:this.trans3To1?1:3:w?(b?this.activityNotRunning=!0:y&&(this.activityLackAward=!0),5):b?6:y?7:this.trans4To2?2:4:9},handleStatus:function(e,n){console.log("===activityStatus===",this.data.activityStatus);var o=(e||{}).data||{},i=o.activityInfo,a=o.groupInfo,r=o.winInfo,s=o.userType,c=i||{},u=c.startTime,p=c.endTime,h=a||{},d=h.groupId,l=h.status,g=h.assistList,f=void 0===g?[]:g,v=h.issueNewGroup,m=r||{},w=m.awardInfo,b=m.visited,y=this.data,P=y.activityStatus,_=y.needCount;if([3,4,6,7,8,9,10].indexOf(P)>=0)this.setData({showInfoPop:!0,infoPopupContent:I[P]}),7===P&&this.errorReport({sec_category:"社群裂变-奖品不足",content:this.activityId});else if(1===P){this.myGroupId=d;var k=new Array(_).fill({avatar:"https://p0.meituan.net/travelcube/9c8fc00e3ada45983ab54a3f1e7028232432.png",isDefault:!0},0,_),D=f.concat(k).slice(0,_),T=4===l?this.getAwardInfo(w):{};this.setData({assistNum:f.length,inviteList:D,status:l,issueNewGroup:v,award:T,groupStatus:l,showAwardPop:4===l&&!b}),this.sendReport("PV","",{userType:s}),1===l&&this.sendReport("MV","b_group_zue7sk9p_mv"),this.sendReport("MV","b_group_apcrzosb_mv")}else if(2===P){var R=this.formatAwardProgress(u,p);this.setData({awardProgress:R}),this.sendReport("PV"),this.sendReport("MV","b_group_apcrzosb_mv")}else if(5===P){var A=(n||{}).groupInfo||{},S=A.name,x=A.avatar,M=A.assistList,C=void 0===M?[]:M,L=new Array(_).fill({avatar:"https://p0.meituan.net/travelcube/9c8fc00e3ada45983ab54a3f1e7028232432.png"},0,_),G=C.concat(L).slice(0,_);this.setData({name:S,avatar:x,inviterAssistList:G,inviterNum:C.length}),this.sendReport("PV"),this.sendReport("MV","b_group_apcrzosb_mv")}if(!this.data.showInfoPop&&!this.onlyShowOnce)if(this.activityNotRunning){var q=1===P?4===l?"恭喜您完成邀请，奖励已发放":"奖品暂时被领光，我们会在24小时内补发给你":"活动已过期，仍可进群领福利";this.setData({showInfoPop:!0,infoPopupContent:t(t({},I[6]),{},{content:q,cutout:!1})}),this.onlyShowOnce=!0}else this.activityLackAward&&(this.setData({showInfoPop:!0,infoPopupContent:t(t({},I[7]),{},{content:"活动太火爆了，仍可进群领福利",cutout:!1})}),this.onlyShowOnce=!0)},formatActivityTime:function(t,e){if(!t||!e)return"";var n=new Date(t),o=n.getFullYear(),i=n.getMonth()+1,a=n.getDate(),r=new Date(e),s=r.getFullYear(),c=r.getMonth()+1,u=r.getDate(),p="".concat(o,".").concat(i,".").concat(a,"~");return o===s?i===c?"".concat(p).concat(u):"".concat(p).concat(c,".").concat(u):"".concat(p).concat(s,".").concat(c,".").concat(u)},formatAwardProgress:function(t,e){if(!t||!e)return{barWidth:0,percent:0};var n=(Date.now()-t)/(e-t);return n=n>1?1:n<0?0:n,{barWidth:Math.floor(262*n),percent:Math.floor(100*n)}},getAwardInfo:function(t){if(!t)return{};var e;try{e=JSON.parse(t)}catch(t){console.log("parse award error")}var n=e&&e[0]||{};return n.expireFormatTime=this.formatExpireTime(n.expireTime),n},formatExpireTime:function(t){if(!t)return"";var e=new Date(t);return[e.getFullYear(),e.getMonth()+1,e.getDate()].join("-")},createNewGroup:function(){var t=this;return o(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!t.launching){n.next=2;break}return n.abrupt("return");case 2:_.login(o(e().mark((function n(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t.launching=!0,e.next=3,t.getRiskParams();case 3:o=e.sent,i=_.globalData.token,h.request({url:v,method:"POST",data:{activityId:t.activityId,riskParams:o},header:{token:i},useSign:!0,useSignAndSiua:!0}).then((function(e){t.launching=!1;var n=(e||{}).data.code;0===n?t.initData():2006===n?t.setData({showActivityLimitInfoPop:!0,infoPopupContent:I[11]}):(a.showToast({icon:"none",title:"请稍后再试"}),t.errorReport({sec_category:"社群裂变-再次参加接口数据异常",content:n}))})).catch((function(e){console.log(v,e),t.launching=!1,a.showToast({icon:"none",title:"请稍后再试"}),t.errorReport({sec_category:"社群裂变-再次参加接口数据异常",content:"catch"})}));case 6:case"end":return e.stop()}}),n)}))));case 3:case"end":return n.stop()}}),n)})))()},enterGroup:function(){var t=this;return o(e().mark((function n(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.previewQrcode(),t.inviteGroupId||_.login((function(){var e=_.globalData.token;h.request({url:m,method:"POST",data:{activityId:t.activityId,channelType:1,lch:t.lch||""},header:{token:e}}).then((function(){})).catch((function(t){console.log(m,t)}))})),t.sendReport("MC","b_group_tfomc4xj_mc",{inviter:t.inviter||"",inviteGroupId:t.inviteGroupId||-999});case 3:case"end":return e.stop()}}),n)})))()},reqSubMsg:function(){var t=this;return new Promise((function(e){a.requestSubscribeMessage?a.requestSubscribeMessage({tmplIds:[P],_bizType:"2302",success:function(n){console.log("===== res",n),t.sendReport("MV","b_group_4vwjqwet_mv",{module_name:P,result:n[P]}),e()},fail:function(n){console.log("===== err",n),t.sendReport("MV","b_group_4vwjqwet_mv",{module_name:P,result:"reject"}),e()}}):e()}))},assistFriend:function(){var t=this;return o(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:t.reqSubMsg().then((function(){t.previewQrcode()})),_.login(o(e().mark((function n(){var o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=_.globalData.token,e.next=3,t.getRiskParams();case 3:i=e.sent,h.request({url:f,method:"POST",data:{groupId:t.inviteGroupId,riskParams:i},header:{token:o},useSign:!0,useSignAndSiua:!0}).then((function(){})).catch((function(t){console.log(f,t)}));case 5:case"end":return e.stop()}}),n)})))),t.sendReport("MC","b_group_c6y5a0bz_mc",{inviter:t.inviter||"",inviteGroupId:t.inviteGroupId||-999});case 3:case"end":return n.stop()}}),n)})))()},previewQrcode:function(){var t=this.data,e=t.baredGroupUrl,n=t.groupUrl||e;n&&a.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[n]})},gotoActivityRule:function(){a.navigateTo({url:"/lancer-native/index?scene=243&activityId=".concat(this.activityId)})},gotoActivityRecord:function(){this.sendReport("MC","b_group_apcrzosb_mc"),a.navigateTo({url:"/lancer-native/index?scene=496&activityId=".concat(this.activityId)})},goToCoupon:function(){this.closeAwardPopup(),a.navigateTo({url:"/pt-skyline/coupons/coupons"})},clickInfoPopup:function(){this.setData({showInfoPop:!this.data.showInfoPop});var t=this.data.infoPopupContent,e=void 0===t?{}:t,n=e.id,o=e.cutout;switch(n){case"3":this.trans3To1=!0,this.initData();break;case"4":this.trans4To2=!0,this.initData();break;case"6":case"7":o&&this.navBack();break;case"8":case"10":this.navBack();break;case"a1":this.initData();break;case"a2":this.navBack()}},clickCreatePoster:function(){var t=this;if(!this.posterLock){this.posterLock=!0,this.sendReport("MC","b_group_zue7sk9p_mc"),this.initPoster();var e=_.globalData.token;h.request({url:w,method:"GET",data:{activityId:this.activityId,groupId:this.myGroupId},header:{token:e}}).then((function(e){var n=(e||{}).data||{},o=n.code,i=n.data;0===o&&i&&i.posterUrl?t.setData({posterImg:i.posterUrl}):(t.closePoster(),a.showToast({icon:"none",title:"请稍后再试"}))})).catch((function(e){console.log(w,e),t.closePoster(),a.showToast({icon:"none",title:"请稍后再试"})}))}},initPoster:function(){var t=this.getPosterArea(),e=t.safeBottomInRpx,n=t.posterBottom,o=t.fitPosterHeight,i=this.data.posterImgHeight;this.setData({showPoster:!0,safeBottomInRpx:e,posterBottom:n,posterImgHeight:i<=o?i:o})},getPosterArea:function(){if(this.posterAreaData)return this.posterAreaData;var t=a.getSystemInfoSync(),e=t.screenHeight,n=void 0===e?0:e,o=t.safeArea,i=void 0===o?{}:o,r=t.windowWidth,s=void 0===r?0:r,c=t.windowHeight,u=void 0===c?0:c,p=i.bottom,h=s?750/s:2,d=h*(n!==(void 0===p?0:p)?40:20),l=226+d;return this.posterAreaData={safeBottomInRpx:d,windowHeight:u,posterBottom:l,fitPosterHeight:u*h-l},this.posterAreaData},closePoster:function(){this.posterLock=!1,this.setData({showPoster:!1})},savePoster:function(){var t=this,e=this.data.posterImg;e&&a.downloadFile({url:e,success:function(e){a.saveImageToPhotosAlbum({_mt:{sceneToken:"pt-fb31a60ede6b3151"},filePath:e.tempFilePath,success:function(){t.closePoster(),a.showToast({title:"海报已保存到相册中",icon:"none"}),t.sendReport("MV","b_group_79k3665o_mv",{result:1})},fail:function(){a.showToast({title:"请打开保存相册权限后重试",icon:"none"}),t.sendReport("MV","b_group_79k3665o_mv",{result:0})}})},fail:function(e){console.log("===== downloadFile err",e),a.showToast({icon:"none",title:"保存失败，请稍后重试"}),t.sendReport("MV","b_group_79k3665o_mv",{result:0})}})},navBack:function(){(getCurrentPages()||[]).length<=1?a.switchTab({url:"/index/pages/mt/mt"}):a.navigateBack()},closeAwardPopup:function(){this.setData({showAwardPop:!1})},mainBtnShare:function(){this.sendReport("MC","b_group_b65wd6p5_mc",{button_name:"主邀请button"}),this.showSubscribeMsg()},littleBtnShare:function(){this.sendReport("MC","b_group_b65wd6p5_mc",{button_name:"加号邀请"}),this.showSubscribeMsg()},getCID:function(){return{1:"c_group_l6chsa35",2:"c_group_j3xt0iko",5:"c_group_yfskcjqn"}[""+this.data.activityStatus]},sendReport:function(e,n){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=this.getCID(),r={activity_id:this.activityId};switch(e){case"PV":var s={custom:t(t(t({},o),r),{},{inviter:this.inviter||"",inviteGroupId:this.inviteGroupId||-999,pagePath:this.pagePath})};i.lxSDK.pageView(a,s);break;case"MC":i.lxSDK.moduleClick(n,Object.assign(o,r),{cid:a});break;case"MV":i.lxSDK.moduleView(n,Object.assign(o,r),{cid:a})}},perfReport:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.timestamp;if(!this.didPerfReport&&e&&_.monitor&&_.monitor.report){var n=this.data.lancer||{},o=n.getPageInfo;if("function"==typeof o){this.didPerfReport=!0;var i=o()||{},a=i.timeline,r=void 0===a?{}:a,s=r.attached,c=r.renderComplete,u=c&&s?c-s:0,p=e-this.componentAttachedTimestamp;_.monitor.report("custom-pref",{page:"groupFission",key:"pageAttach2Render",value:u},!0),_.monitor.report("custom-pref",{page:"groupFission",key:"compAttach2Render",value:p},!0),console.log("====pageAttach2Render",u),console.log("====compAttach2Render",p)}}},headImgLoaded:function(){if(_.monitor&&_.monitor.report){var t=Date.now()-this.componentAttachedTimestamp;_.monitor.report("custom-pref",{page:"groupFission",key:"compAttach2Image",value:t},!0),console.log("====compAttach2Image",t)}},errorReport:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.sec_category,n=void 0===e?"":e,o=t.content,i=void 0===o?"":o;u({sec_category:n,content:i})},getLonLat:function(){return s().then((function(t){var e=t.lat,n=t.lng;return{latitude:Math.floor(+e*Math.pow(10,6)),longitude:Math.floor(+n*Math.pow(10,6))}})).catch((function(){return{}}))},getRiskParams:function(){return new Promise((function(t){var e=_.globalData.openIdCipher;_.getUUID().then((function(n){p.g((function(o){_.getOpenId((function(i){var a={uuid:n,platform:13,appletsFingerprint:o,wxRiskLevel:JSON.stringify({appid:"wxde8ac0a21135c07d",openid:i,mchid:"1399386702"}),openid:i,expoId:e};t(a)}))}))}))}))},setCustom:function(){var t=this;_.getSysInfo((function(e){var n=_.getMenuRect(e).top;t.setData({customTop:n})}))},pullDownRefresh:function(){this.initData()},showSubscribeMsg:function(){var t=this;a.requestSubscribeMessage&&a.getSetting({withSubscriptions:!0,success:function(){var e=[];t.successId||e.push(y),t.progressId||e.push(b),a.requestSubscribeMessage({tmplIds:e,_bizType:"2302",success:function(e){"accept"===e[y]&&(t.successId=!0),"accept"===e[b]&&(t.progressId=!0),t.sendReport("MV","b_group_4vwjqwet_mv",{module_name:y,result:e[y]}),t.sendReport("MV","b_group_4vwjqwet_mv",{module_name:b,result:e[b]})},fail:function(t){console.log("===>>> 失败了",t)}})}})},shareAppMessage:function(){var t={};this.shareTitle&&(t.title=this.shareTitle),this.shareImg&&(t.imageUrl=this.shareImg);var e=(_.globalData||{}).userId,n=void 0===e?"":e,o=getCurrentPages(),a=(o[o.length-1]||{}).options,r=a.scene,s=a.activityId,c=a.groupId,u=this.myGroupId?this.myGroupId:c||"",p=u?"&groupId=".concat(u):"",h="/lancer-native/index?scene=".concat(r,"&activityId=").concat(s,"&inviter=").concat(n).concat(p);console.log("=== share pathUrl",h),t.path=h;var d=this.getCID();return i.lxSDK.moduleView("b_group_r5f6pnss_mv",{cid:d,trace:{activity_id:this.activityId,inviter:"".concat(n)||"",groupId:this.myGroupId||-999,pagePath:h}},{cid:"c_group_ctwekdqv",category:"group"}),t}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/group-fission/index.js'});require("lancer-async/components/group-fission/index.js");$gwx14_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_36 || [];
function gz$gwx14_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background'])
Z([a,[3,'background-image:url('],[[6],[[7],[3,'subscribe']],[3,'background']],[3,');']])
Z([[9],[[10],[[6],[[7],[3,'subscribe']],[3,'btnInfo']]],[[8],'paddingTop',[[7],[3,'paddingTop']]]])
Z([3,'subscribeBtn'])
Z([[9],[[9],[[10],[[6],[[7],[3,'subscribe']],[3,'backBtnInfo']]],[[8],'height',[[7],[3,'height']]]],[[8],'paddingTop',[[7],[3,'paddingTop']]]])
Z([3,'backBtn'])
Z([[9],[[9],[[9],[[10],[[7],[3,'subscribe']]],[[8],'showGuideGIF',[[7],[3,'showGuideGIF']]]],[[8],'height',[[7],[3,'height']]]],[[8],'paddingTop',[[7],[3,'paddingTop']]]])
Z([3,'guideGif'])
Z(z[3])
Z([3,'onSubscribeBtnClick'])
Z([a,[3,'subscribe-btn-image '],[[2,'?:'],[[7],[3,'useAnimation']],[1,'btn-animation'],[1,'']]])
Z([3,'widthFix'])
Z([[7],[3,'image']])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx;']])
Z(z[5])
Z([3,'goBack'])
Z([3,'back-btn'])
Z([a,[3,'padding-top:'],[[7],[3,'paddingTop']],[3,'px;height:'],[[7],[3,'height']],[3,'px;line-height:'],[[7],[3,'height']],[3,'px;left:'],[[6],[[7],[3,'position']],[3,'left']],z[13][3]])
Z([3,'back-btn-image'])
Z(z[11])
Z(z[12])
Z([a,z[13][1],z[13][2],z[13][3]])
Z(z[7])
Z([[2,'&&'],[[7],[3,'showGuideGIF']],[[7],[3,'guideGIF']]])
Z([3,'guide-gif'])
Z(z[11])
Z([[7],[3,'guideGIF']])
Z([a,[3,'margin-top: '],[[2,'+'],[[7],[3,'height']],[[7],[3,'paddingTop']]],[3,'px;width: '],[[7],[3,'guideGIFWidth']],[3,'rpx;height: '],[[7],[3,'guideGIFHeight']],z[13][3]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_36=true;
var x=['./lancer-async/components/h5-game-subscribe/index.wxml'];d_[x[0]]={}
d_[x[0]]["subscribeBtn"]=function(e,s,r,gg){
var z=gz$gwx14_XC_36_1()
var b=x[0]+':subscribeBtn'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/h5-game-subscribe/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['bindtap',9,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["backBtn"]=function(e,s,r,gg){
var z=gz$gwx14_XC_36_1()
var b=x[0]+':backBtn'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/h5-game-subscribe/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',15,'class',1,'style',2],[],e,s,gg)
var xC=_mz(z,'image',['class',18,'mode',1,'src',2,'style',3],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["guideGif"]=function(e,s,r,gg){
var z=gz$gwx14_XC_36_1()
var b=x[0]+':guideGif'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/h5-game-subscribe/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,23,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'image',['class',24,'mode',1,'src',2,'style',3],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_36_1()
var cCN=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oDN=_v()
_(cCN,oDN)
var lEN=_oz(z,3,e,s,gg)
var aFN=_gd(x[0],lEN,e_,d_)
if(aFN){
var tGN=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
oDN.wxXCkey=3
aFN(tGN,tGN,oDN,gg)
gg.f=cur_globalf
}
else _w(lEN,x[0],1,95)
var eHN=_v()
_(cCN,eHN)
var bIN=_oz(z,5,e,s,gg)
var oJN=_gd(x[0],bIN,e_,d_)
if(oJN){
var xKN=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
eHN.wxXCkey=3
oJN(xKN,xKN,eHN,gg)
gg.f=cur_globalf
}
else _w(bIN,x[0],1,179)
_(r,cCN)
var oLN=_v()
_(r,oLN)
var fMN=_oz(z,7,e,s,gg)
var cNN=_gd(x[0],fMN,e_,d_)
if(cNN){
var hON=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oLN.wxXCkey=3
cNN(hON,hON,oLN,gg)
gg.f=cur_globalf
}
else _w(fMN,x[0],1,278)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/h5-game-subscribe/index.wxml'] = [$gwx14_XC_36, './lancer-async/components/h5-game-subscribe/index.wxml'];else __wxAppCode__['lancer-async/components/h5-game-subscribe/index.wxml'] = $gwx14_XC_36( './lancer-async/components/h5-game-subscribe/index.wxml' );
	;__wxRoute = "lancer-async/components/h5-game-subscribe/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/h5-game-subscribe/index.js";define("lancer-async/components/h5-game-subscribe/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{subscribe:{type:Object,value:{tmplIds:[],btnInfo:{},backBtnInfo:{},result:{},background:"",guideGIF:"https://p0.meituan.net/travelcube/c23bf0f567b3c47833bcc781de44dfc4194773.gif",guideGIFWidth:600,guideGIFHeight:400}}},data:{height:0,paddingTop:0,showGuideGIF:!1},attached:function(){this.init()},methods:{init:function(){var e=this.data.subscribe,i=e.tmplIds,n=void 0===i?[]:i,a=e.btnInfo,s=void 0===a?{}:a,r=e.backBtnInfo,o=void 0===r?{}:r,u=e.result,c=void 0===u?{}:u;Object.assign(this,{tmplIds:this.formatTmplIds(n),result:c,btnInfo:s,backBtnInfo:o}),t.hideShareMenu({menus:["shareAppMessage","shareTimeline"]});var p=this.adapterNavigationBar(),d=p.height,h=p.paddingTop;this.setData({height:d,paddingTop:h})},formatTmplIds:function(t){var e=[];return t.forEach((function(t){e.push(t.tmplId)})),e},onSubscribeBtnClick:function(){var e=this;"function"==typeof t.requestSubscribeMessage&&t.getSetting({withSubscriptions:!0,success:function(i){var n=!1,a=(i||{}).subscriptionsSetting||{},s=a.itemSettings,r=a.mainSwitch;s&&(n=e.tmplIds.every((function(t){return!!s[t]}))),!n&&r&&setTimeout((function(){e.setData({showGuideGIF:!0})}),500),t.requestSubscribeMessage({tmplIds:e.tmplIds,_bizType:"2302",complete:function(i){e.setData({showGuideGIF:!1});var n=e.result,a=n.accept,s=n.reject,r=!0;Object.keys(i).forEach((function(t){"accept"===i[t]&&(r=!1)}));var o=r?s:a,u=o.toast;u&&t.showToast({title:u,icon:"none",duration:3e3}),e.pageJump(o,!r)}})}})},goBack:function(){this.pageJump(this.backBtnInfo)},pageJump:function(e){var i=e.url,n=e.urlType,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];if(i)"redirectTo"===n?t.redirectTo({url:i}):t.navigateTo({url:i});else if(a){var s=getCurrentPages();s.length>1?t.navigateBack():t.switchTab({url:"/index/pages/mt/mt"})}},adapterNavigationBar:function(){var e=t.getSystemInfoSync(),i=e.system,n=e.statusBarHeight;return{height:i&&i.includes("ios")?44:48,paddingTop:n}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/h5-game-subscribe/index.js'});require("lancer-async/components/h5-game-subscribe/index.js");$gwx14_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_37 || [];
function gz$gwx14_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div block-image-enhance-container'])
Z([a,[3,'min-height: '],[[2,'||'],[[7],[3,'height']],[1,1]],[3,'rpx']])
Z([[2,'==='],[[7],[3,'isShare']],[1,'share']])
Z([a,[3,'button-reset-wrap image-wrap anchor-container '],[[2,'?:'],[[7],[3,'anchor']],[[2,'+'],[1,'anchor-container-'],[[7],[3,'anchor']]],[1,'']]])
Z([3,'share'])
Z([3,'true'])
Z([3,'jump'])
Z([a,[3,'_img image '],[[2,'?:'],[[7],[3,'blur']],[1,'blur'],[1,'']],[3,' anchor-'],[[7],[3,'anchor']]])
Z([[7],[3,'lazy']])
Z([[2,'?:'],[[6],[[7],[3,'imgStyle']],[3,'height']],[1,'scaleToFill'],[1,'widthFix']])
Z([[7],[3,'src']])
Z([a,[3,'margin-top: '],[[6],[[7],[3,'imgStyle']],[3,'offsetY']],[3,'rpx; margin-left: '],[[6],[[7],[3,'imgStyle']],[3,'offsetX']],[3,'rpx; width: '],[[2,'?:'],[[6],[[7],[3,'imgStyle']],[3,'height']],[1,'auto'],[1,'100%']],[3,'; height: '],[[2,'?:'],[[6],[[7],[3,'imgStyle']],[3,'height']],[[2,'+'],[[6],[[7],[3,'imgStyle']],[3,'height']],[1,'rpx']],[1,'auto']],[3,';']])
Z([[7],[3,'img']])
Z([3,'_imgOnLoadError'])
Z([3,'_imgOnLoad'])
Z([[7],[3,'imgLoad']])
Z(z[12])
Z([3,'width:0;height:0;opacity:0'])
Z([a,[3,'_div image-wrap anchor-container '],z[3][2]])
Z(z[6])
Z([a,z[7][1],z[7][2],z[7][3],z[7][4]])
Z(z[8])
Z(z[9])
Z(z[10])
Z([a,z[11][1],z[11][2],z[11][3],z[11][4],z[11][5],z[11][6],z[11][7],z[11][8],z[11][9]])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([3,'widthFix'])
Z(z[12])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_37=true;
var x=['./lancer-async/components/image-enhance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_37_1()
var cQN=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oRN=_v()
_(cQN,oRN)
if(_oz(z,2,e,s,gg)){oRN.wxVkey=1
var lSN=_mz(z,'button',['class',3,'openType',1,'plain',2],[],e,s,gg)
var tUN=_mz(z,'image',['bindtap',6,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(lSN,tUN)
var eVN=_n('slot')
_(lSN,eVN)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,12,e,s,gg)){aTN.wxVkey=1
var bWN=_mz(z,'image',['hidden',-1,'binderror',13,'bindload',1,'data-src',2,'src',3,'style',4],[],e,s,gg)
_(aTN,bWN)
}
aTN.wxXCkey=1
aTN.wxXCkey=3
_(oRN,lSN)
}
else{oRN.wxVkey=2
var oXN=_n('view')
_rz(z,oXN,'class',18,e,s,gg)
var oZN=_mz(z,'image',['bindtap',19,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(oXN,oZN)
var f1N=_n('slot')
_(oXN,f1N)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,25,e,s,gg)){xYN.wxVkey=1
var c2N=_mz(z,'image',['hidden',-1,'binderror',26,'bindload',1,'data-src',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(xYN,c2N)
}
xYN.wxXCkey=1
xYN.wxXCkey=3
_(oRN,oXN)
}
oRN.wxXCkey=1
oRN.wxXCkey=3
oRN.wxXCkey=3
_(r,cQN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/image-enhance/index.wxml'] = [$gwx14_XC_37, './lancer-async/components/image-enhance/index.wxml'];else __wxAppCode__['lancer-async/components/image-enhance/index.wxml'] = $gwx14_XC_37( './lancer-async/components/image-enhance/index.wxml' );
	;__wxRoute = "lancer-async/components/image-enhance/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/image-enhance/index.js";define("lancer-async/components/image-enhance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../utils/utils.js"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{image:{type:String,observer:function(t){this.setData({src:t})}},href:String,hrefL:Object,oversea:Boolean,lazy:{type:Boolean,value:!0},anchor:String,height:String,imgStyle:{type:Object,value:{width:0,height:0,offsetX:0,offsetY:0,quality:80,autoCompress:!0}},lancer:Object},data:{src:"",overseaSrc:"",gif:"https://p0.meituan.net/travelcube/f101608a8db2af990acf5ef199c262073777.gif",dom:null,id:null,blur:!0,webP:"",isShare:""},methods:{jump:function(){var t=(0,i.getJumpUrl)(this.data.href,this.data.hrefL);t&&(0,i.handleJump)(t,this.data.lancer)},convertOversea:function(){this.data.oversea?this.overseaSrc=this.data.image.replace(/(p1|p0)/,"osp"):this.overseaSrc=this.data.image,this.initImg()},initImg:function(){this.setData({img:this.overseaSrc})},initBlurImg:function(){var t=/(jpg|jpeg)$/.test(this.data.image),e="",i=this.data.imgStyle;t&&(e="@360w_10Q",!0===i.autoCompress&&i.quality>=1&&i.quality<=100&&(e="@"+i.quality+"Q"),i.width>0&&(e=e+"_"+i.width+"w"),i.height>0&&(e=e+"_"+i.height+"h")),this.setData({src:this.overseaSrc+e})},initSetting:function(){this.setData({blur:!0}),this.convertOversea(),this.initBlurImg()},_imgOnLoad:function(){this.setData({src:this.overseaSrc,blur:!1})},_imgOnLoadError:function(){this.setData({src:this.overseaSrc,blur:!1})},jump2Anchor:function(t){var i=this.createSelectorQuery(),r=".anchor-".concat(this.data.anchor);i.select(r).boundingClientRect(),i.selectViewport().scrollOffset(),i.exec((function(i){var r=e(i,2),s=r[0],n=r[1],h=s&&s.top||0,o=s&&s.height||0,c=n&&n.scrollTop||0;a.pageScrollTo({scrollTop:c+h-o/2-t})}))},anchorJump:function(){var t=this.data.lancer;this.listen=this.listenJump.bind(this),t.event.on("jump2AnchorPoint",this.listen)},listenJump:function(t){var e=t.href,i=t.offsetTop;e===this.data.anchor&&this.jump2Anchor(i||0)},setShare:function(){if(this.data.href&&"{"===this.data.href[0]){var e=null;try{e=JSON.parse(this.data.href)}catch(t){}e&&"share"===e.event&&"object"===t(e.props)&&this.setData({isShare:e.event})}}},attached:function(){this.initSetting(),this.firstLoadId=[],this.anchorJump(),this.setShare(),this.Observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:50})},detached:function(){this.Observer.disconnect(),this.data.lancer.event.off("jump2AnchorPoint",this.listen)}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/image-enhance/index.js'});require("lancer-async/components/image-enhance/index.js");$gwx14_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_38 || [];
function gz$gwx14_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div block-component-image'])
Z([3,'lancer-component-image'])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'min-height:'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]],[1,';']],[3,' flex: 1']])
Z([[2,'==='],[[7],[3,'isShare']],[1,'share']])
Z([a,[3,'button-reset-wrap image-wrap anchor-container '],[[2,'?:'],[[7],[3,'anchor']],[[2,'+'],[1,'anchor-container-'],[[7],[3,'anchor']]],[1,'']]])
Z([3,'share'])
Z([3,'jump'])
Z([a,[3,'_img image anchor-'],[[7],[3,'anchor']]])
Z([1,true])
Z([3,'widthFix'])
Z([[7],[3,'image']])
Z([3,'width: 100%;height: auto'])
Z([a,[3,'_div image-wrap anchor-container '],z[4][2]])
Z(z[6])
Z([a,z[7][1],z[7][2]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_38=true;
var x=['./lancer-async/components/image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_38_1()
var o4N=_mz(z,'view',['class',0,'slot',1,'style',1],[],e,s,gg)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,3,e,s,gg)){c5N.wxVkey=1
var o6N=_mz(z,'button',['class',4,'openType',1],[],e,s,gg)
var l7N=_mz(z,'image',['bindtap',6,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(o6N,l7N)
var a8N=_n('slot')
_(o6N,a8N)
_(c5N,o6N)
}
else{c5N.wxVkey=2
var t9N=_n('view')
_rz(z,t9N,'class',12,e,s,gg)
var e0N=_mz(z,'image',['bindtap',13,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(t9N,e0N)
var bAO=_n('slot')
_(t9N,bAO)
_(c5N,t9N)
}
c5N.wxXCkey=1
c5N.wxXCkey=3
c5N.wxXCkey=3
_(r,o4N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/image/index.wxml'] = [$gwx14_XC_38, './lancer-async/components/image/index.wxml'];else __wxAppCode__['lancer-async/components/image/index.wxml'] = $gwx14_XC_38( './lancer-async/components/image/index.wxml' );
	;__wxRoute = "lancer-async/components/image/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/image/index.js";define("lancer-async/components/image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../@babel/runtime/helpers/typeof"),a=require("../../utils/utils.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{image:{type:String,default:""},href:String,hrefL:{type:Object,optionalTypes:[Object,null]},supportReplace:{type:Boolean,default:!1},anchor:{type:String,optionalTypes:[String,null],default:"name"},height:{type:Number,default:0},valLab:Array,lancer:Object,lancerName:String},data:{imageObserver:null,src:"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",loading:!0,reportMes:{},isShare:""},attached:function(){var e=this.data.lancer;if(this.listen=this.listenJump.bind(this),e.event.on("jump2AnchorPoint",this.listen),this.data.href&&"{"===this.data.href[0]){var a=null;try{a=JSON.parse(this.data.href)}catch(e){}null!==a&&a.hasOwnProperty("event")&&a.hasOwnProperty("props")&&"string"==typeof a.event&&"object"===t(a.props)&&"share"===a.event&&this.setData({isShare:a.event})}},detached:function(){this.data.lancer.event.off("jump2AnchorPoint",this.listen),this.observer&&this.observer.disconnect()},ready:function(){var e=this;this.observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:10}),this.observer.observe(".block-component-image",(function(){if(e.didShow)e.observer.disconnect();else if(e.didShow=!0,getApp().Lancer.config.lx.moduleView("b_pg7ul6ia",e.getNewVal()),"lancer-component-mtpt-image"===(e.data||{}).lancerName){var t=(e.data||{}).lancer;t&&t.lxReport({type:"MV",bid:"b_h1aqnvu2",valLab:e.getNewVal()})}}))},methods:{jump:function(){var e=(0,a.getJumpUrl)(this.data.href,this.data.hrefL);if((0,a.handleJump)(e,this.data.lancer),"lancer-component-mtpt-image"===(this.data||{}).lancerName){var t=(this.data||{}).lancer;t&&t.lxReport({type:"MC",bid:"b_z3vrlge4",valLab:this.getNewVal(),tag:!0,ctx:this})}},getNewVal:function(){var e={};return this.data.valLab&&this.data.valLab.length>0&&this.data.valLab.forEach((function(t){e[t.key]=t.val})),e},jump2Anchor:function(t){var a=this.createSelectorQuery(),i=".anchor-".concat(this.data.anchor);a.select(i).boundingClientRect(),a.selectViewport().scrollOffset(),a.exec((function(a){var i=e(a,2),n=i[0],o=i[1],s=n&&n.top||0,l=n&&n.height||0,c=o&&o.scrollTop||0;r.pageScrollTo({scrollTop:c+s-l/2-t})}))},listenJump:function(e){var t=e.href,a=e.offsetTop;t===this.data.anchor&&this.jump2Anchor(a||0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/image/index.js'});require("lancer-async/components/image/index.js");$gwx14_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_39 || [];
function gz$gwx14_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'belowWX8']])
Z([3,'jumpWebview'])
Z([3,'background'])
Z([3,'背景图片'])
Z([3,'image'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageWithGuide']])
Z([3,'previewQrcode'])
Z([3,'container'])
Z(z[3])
Z(z[4])
Z(z[5])
Z([[7],[3,'bgImageWithQrcode']])
Z([3,'imageError'])
Z([3,'qrcode'])
Z([[7],[3,'qrCodeUrl']])
Z(z[13])
Z([[7],[3,'decorationQRCodeUrl']])
Z([3,'display:none;'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_39=true;
var x=['./lancer-async/components/join-long-press/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_39_1()
var xCO=_v()
_(r,xCO)
if(_oz(z,0,e,s,gg)){xCO.wxVkey=1
var oDO=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fEO=_mz(z,'image',['alt',3,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oDO,fEO)
_(xCO,oDO)
}
else{xCO.wxVkey=2
var cFO=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var hGO=_mz(z,'image',['alt',9,'class',1,'mode',2,'src',3],[],e,s,gg)
_(cFO,hGO)
var oHO=_mz(z,'image',['binderror',13,'class',1,'src',2],[],e,s,gg)
_(cFO,oHO)
_(xCO,cFO)
var cIO=_mz(z,'image',['binderror',16,'src',1,'style',2],[],e,s,gg)
_(xCO,cIO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
xCO.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/join-long-press/index.wxml'] = [$gwx14_XC_39, './lancer-async/components/join-long-press/index.wxml'];else __wxAppCode__['lancer-async/components/join-long-press/index.wxml'] = $gwx14_XC_39( './lancer-async/components/join-long-press/index.wxml' );
	;__wxRoute = "lancer-async/components/join-long-press/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/join-long-press/index.js";define("lancer-async/components/join-long-press/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),n=getApp(),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js");Component({properties:{id:{type:String,value:""},cityLinks:{type:String,value:'{"45": "https://mp.weixin.qq.com/s/OO1WjEi60QAVBOk0dJje4g"}'},bgImageWithQrcode:{type:String,value:"https://p0.meituan.net/travelcube/b8896f7a6aab11b5e5580e3780c50433414703.png"},bgImageWithGuide:{type:String,value:"https://p1.meituan.net/travelcube/10079a987fe46e100badee72a50c2c7d114164.png"},useMockCity:{type:Boolean,value:!1},mockCity:{type:String,value:"0"},lancer:Object},data:{qrCodeUrl:"https://p0.meituan.net/travelcube/6e29b25f8a58c28387fb2e4fb9c32ec067235.png"},attached:function(){var n=this;return t(e().mark((function t(){var a,o,i,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{a=r.getSystemInfoSync()||{},n.wxVersion=a&&a.version||""}catch(e){n.wxVersion=""}o=n.v1BelowV2(n.wxVersion,"8.0.0"),n.setData({belowWX8:o&&o>0});try{n.links=JSON.parse(n.data.cityLinks)}catch(e){console.log("====>>>> json parse error",e),n.links={}}return e.next=6,n.getQrcode();case 6:i=e.sent,c=i.qrCodeUrl,s=i.decorationQRCodeUrl,n.setData({qrCodeUrl:c,decorationQRCodeUrl:s}),console.log("================",c,s);case 11:case"end":return e.stop()}}),t)})))()},methods:{getCityId:function(){var e=this;return new Promise((function(t){e.cityId?t(e.cityId):n.getLocation().then((function(r){var n=r.latitude,o=r.longitude;n&&o?a.request({url:"https://i.meituan.com/evolve/postition/getidbycoordinate",data:{longitude:o,latitude:n},success:function(r){var n=r.data,a=(n.code,n.data),o=a&&a[0]?a[0]:"0";e.cityId=o,t(o)},fail:function(){t("0")}}):t("0")})).catch((function(){t("0")}))}))},getQrcode:function(){var r=this;return t(e().mark((function t(){var n,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getCityId();case 2:return n=e.sent,o=r.links[""+n]?n:"0",r.data.useMockCity&&(o=r.data.mockCity),e.abrupt("return",a.request({url:"https://web.meituan.com/api/corp/liveCodeTag",data:{corpId:"ww6797e313370fa44e",orgId:2,dimensionType:4,dimensionCode:o}}).then((function(e){console.log("===getcode ",e);var t=(e||{}).data||{},r=t.code,n=t.data;return 0===r&&n?n:{}})).catch((function(){return{}})));case 6:case"end":return e.stop()}}),t)})))()},v1BelowV2:function(e,t){e=e.split("."),t=t.split(".");for(var r=Math.max(e.length,t.length);e.length<r;)e.push("0");for(;t.length<r;)t.push("0");for(var n=0;n<r;n++){var a=parseInt(e[n]),o=parseInt(t[n]);if(a>o)return-1;if(a<o)return 1}return 0},previewQrcode:function(){var e=this.data,t=e.decorationQRCodeUrl,n=e.qrCodeUrl,a=t||n;a&&r.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[a]})},imageError:function(){var e=this.data.qrCodeUrl;n.owl&&n.owl.error&&n.owl.error.pushError({sec_category:"进群二维码图片加载失败",content:e,category:"jsError",level:"info"},!0)},jumpWebview:function(){var n=this;return t(e().mark((function t(){var a,o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getCityId();case 2:a=e.sent,n.data.useMockCity&&(a=n.data.mockCity),o=n.links[""+a]||n.links[-1],console.log("===jumpUrl",o),i="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(o)),r.navigateTo({url:i});case 8:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/join-long-press/index.js'});require("lancer-async/components/join-long-press/index.js");$gwx14_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_40 || [];
function gz$gwx14_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div block-component-image'])
Z([3,'lancer-component-image'])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'min-height:'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]],[1,';']],[3,' flex: 1']])
Z([[2,'==='],[[7],[3,'isShare']],[1,'share']])
Z([a,[3,'button-reset-wrap image-wrap anchor-container '],[[2,'?:'],[[7],[3,'anchor']],[[2,'+'],[1,'anchor-container-'],[[7],[3,'anchor']]],[1,'']]])
Z([3,'share'])
Z([3,'jump'])
Z([a,[3,'_img image anchor-'],[[7],[3,'anchor']]])
Z([1,true])
Z([3,'widthFix'])
Z(z[8])
Z([[7],[3,'image']])
Z([3,'height: auto'])
Z([a,[3,'_div image-wrap anchor-container '],z[4][2]])
Z(z[6])
Z([a,z[7][1],z[7][2]])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[11])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_40=true;
var x=['./lancer-async/components/longpress-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_40_1()
var lKO=_mz(z,'view',['class',0,'slot',1,'style',1],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,3,e,s,gg)){aLO.wxVkey=1
var tMO=_mz(z,'button',['class',4,'openType',1],[],e,s,gg)
var eNO=_mz(z,'image',['bindtap',6,'class',1,'lazyLoad',2,'mode',3,'showMenuByLongpress',4,'src',5,'style',6],[],e,s,gg)
_(tMO,eNO)
var bOO=_n('slot')
_(tMO,bOO)
_(aLO,tMO)
}
else{aLO.wxVkey=2
var oPO=_n('view')
_rz(z,oPO,'class',13,e,s,gg)
var xQO=_mz(z,'image',['bindtap',14,'class',1,'lazyLoad',2,'mode',3,'showMenuByLongpress',4,'src',5,'style',6],[],e,s,gg)
_(oPO,xQO)
var oRO=_n('slot')
_(oPO,oRO)
_(aLO,oPO)
}
aLO.wxXCkey=1
aLO.wxXCkey=3
aLO.wxXCkey=3
_(r,lKO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/longpress-image/index.wxml'] = [$gwx14_XC_40, './lancer-async/components/longpress-image/index.wxml'];else __wxAppCode__['lancer-async/components/longpress-image/index.wxml'] = $gwx14_XC_40( './lancer-async/components/longpress-image/index.wxml' );
	;__wxRoute = "lancer-async/components/longpress-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/longpress-image/index.js";define("lancer-async/components/longpress-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{image:{type:String,value:""},anchor:{type:String,value:"name"},height:{type:Number,value:0},val_lab:Array,preview:{type:Boolean,value:!1},lancer:{type:Object}},data:{imageObserver:null,src:"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",loading:!0,reportMes:{},isShare:""},attached:function(){},detached:function(){this.observer&&this.observer.disconnect()},ready:function(){var e=this;this.observer=this.createIntersectionObserver({observeAll:!0}).relativeToViewport({bottom:10}),this.observer.observe(".block-component-image",(function(){e.didShow?e.observer.disconnect():(e.didShow=!0,getApp().Lancer.config.lx.moduleView("b_pg7ul6ia",e.getNewVal()))}))},methods:{jump:function(){console.log("jump",this.data.preview),this.data.preview&&e.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},current:this.data.image,urls:[this.data.image]})},getNewVal:function(){var e={};return this.data.val_lab&&this.data.val_lab.length>0&&this.data.val_lab.forEach((function(t){e[t.key]=t.val})),e}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/longpress-image/index.js'});require("lancer-async/components/longpress-image/index.js");$gwx14_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_41 || [];
function gz$gwx14_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-task-container'])
Z([[7],[3,'showLotteryBtn']])
Z([[7],[3,'showShareBtn']])
Z([[7],[3,'turnOnLimitShare']])
Z([3,'handleShareTask'])
Z([3,'limit-share-btn'])
Z([[7],[3,'shareType']])
Z([3,'share'])
Z([3,'limit-share-btn-content'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/303caec2aefe48135ecbe379d660ca3a590.png'])
Z([3,'limit-cutdown-content'])
Z([[7],[3,'limitShareTimer']])
Z(z[12])
Z([3,'share-btn-txt'])
Z([[7],[3,'shareBtnNum']])
Z([[7],[3,'shareBtnRight']])
Z([[7],[3,'turnOnShareTask']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_41=true;
var x=['./lancer-async/components/lottery-share-task-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_41_1()
var cTO=_n('view')
_rz(z,cTO,'class',0,e,s,gg)
var hUO=_v()
_(cTO,hUO)
if(_oz(z,1,e,s,gg)){hUO.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){hUO.wxVkey=2
var oVO=_v()
_(hUO,oVO)
if(_oz(z,3,e,s,gg)){oVO.wxVkey=1
var cWO=_mz(z,'button',['bind:tap',4,'class',1,'data-from',2,'openType',3],[],e,s,gg)
var oXO=_n('view')
_rz(z,oXO,'class',8,e,s,gg)
var lYO=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oXO,lYO)
var aZO=_n('view')
_rz(z,aZO,'class',11,e,s,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,12,e,s,gg)){t1O.wxVkey=1
var e2O=_v()
_(t1O,e2O)
if(_oz(z,13,e,s,gg)){e2O.wxVkey=1
}
e2O.wxXCkey=1
}
var b3O=_n('view')
_rz(z,b3O,'class',14,e,s,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,15,e,s,gg)){o4O.wxVkey=1
}
var x5O=_v()
_(b3O,x5O)
if(_oz(z,16,e,s,gg)){x5O.wxVkey=1
}
o4O.wxXCkey=1
x5O.wxXCkey=1
_(aZO,b3O)
t1O.wxXCkey=1
_(oXO,aZO)
_(cWO,oXO)
_(oVO,cWO)
}
else if(_oz(z,17,e,s,gg)){oVO.wxVkey=2
}
else{oVO.wxVkey=3
}
oVO.wxXCkey=1
oVO.wxXCkey=3
}
hUO.wxXCkey=1
hUO.wxXCkey=3
_(r,cTO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/lottery-share-task-btn/index.wxml'] = [$gwx14_XC_41, './lancer-async/components/lottery-share-task-btn/index.wxml'];else __wxAppCode__['lancer-async/components/lottery-share-task-btn/index.wxml'] = $gwx14_XC_41( './lancer-async/components/lottery-share-task-btn/index.wxml' );
	;__wxRoute = "lancer-async/components/lottery-share-task-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/lottery-share-task-btn/index.js";define("lancer-async/components/lottery-share-task-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../utils/getHost.js"),i=require("../../utils/task-center.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),u={base64:require("../../../npm/crypto-js/enc-base64.js"),utf8:require("../../../npm/crypto-js/enc-utf8.js")},c={LOTTERY:"LOTTERY",SHARE_SUCESS:"SHARE_SUCESS",LIMIT_SHARE:"LIMIT_SHARE",LIMIT_TIMEOUT_SHARE:"LIMIT_TIMEOUT_SHARE",LIMIT_NOTIME_SHARE:"LIMIT_NOTIME_SHARE",NO_CHANCE_SHARE:"NO_CHANCE_SHARE"},d={LOTTERY:"去抽奖",SHARE_SUCESS:"去抽奖",LIMIT_SHARE:"限时分享任务",LIMIT_NOTIME_SHARE:"限时分享任务",LIMIT_TIMEOUT_SHARE:"超时分享任务",NO_CHANCE_SHARE:"普通分享"},p=getApp();Component({properties:{secretId:{type:String,value:"c4b23f2014"},lotteryBtnText:{type:String,value:"去抽奖x#num"},noShareTaskBtnText:{type:String,value:"告诉好友来抽奖"},turnOnLimitShare:{type:Boolean,value:!0},limitShareTaskConfig:Object,lancer:Object},data:{isButtonDisabled:!1,showAnimation:!1,clearAnimationFrame:!1,defaultNotimeText:"10分钟"},pageLifetimes:{show:function(){var t=this;return a(n().mark((function e(){var r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.clearAnimationFrame&&t.setData({clearAnimationFrame:!1}),!0!==t.openShare){e.next=10;break}return o.getNetworkType({success:function(t){"none"===t.networkType&&o.showToast({icon:"none",title:"网络不稳定，请稍后分享"})}}),e.next=5,t.reportShareResult();case 5:(r=e.sent)?(t.updateBtnStatus(c.SHARE_SUCESS,{textNum:r}),o.showToast({icon:"sucess",title:"分享成功"}),t.data.lancer.event.emit("shareAddLotteryTask",r),t.clearCountdownTimer()):o.showToast({icon:"none",title:"网络不稳定，请稍后分享"}),t.openShare=!1,e.next=11;break;case 10:t.dataInit();case 11:case"end":return e.stop()}}),e)})))()}},lifetimes:{attached:function(){var t=this;return a(n().mark((function e(){var a,i,o,u,c;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data,i=a.lancer,o=a.limitShareTaskConfig,t.setData(r({},o)),u=i.pageInfo||{},c=u.pageId,t.env=(0,s.getEnv)(c),console.log("lottery-share-task-btn attached",t.properties),e.next=7,t.getUserInfoByLocal();case 7:t.dataInit(),t.getUserInfoListen=t.getUserInfoByLocal.bind(t),t.logoutListen=t.logoutHandler.bind(t),i.event.on("game:nextBtnClick",t.onLottery.bind(t)),i.event.on("updateDrawStatus",t.receiveShareTask.bind(t)),i.event.on("game:nextBtnClick",t.updateBtnStatusListen.bind(t)),i.event.on("handleTipPopup",(function(e){"lottery"===e?t.handleGoLottery():"share"===e&&(t.openShare=!0)})),p.event.on("login",t.getUserInfoListen),p.event.on("logout",t.logoutListen);case 16:case"end":return e.stop()}}),e)})))()},detached:function(){this.setData({clearAnimationFrame:!0})}},methods:{clearCountdownTimer:function(){this.timer&&clearTimeout(this.timer),this.setData({limitShareTimer:0})},logoutHandler:function(){this.clearCountdownTimer(),this.token=null},receiveAndOpUserTask:function(){var t=this;return a(n().mark((function e(){var a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.handleCommonParams();case 2:return a=e.sent,e.abrupt("return",(0,i.receiveAndOpUserTask)(r(r({},a),{},{needReceiveTask:!0,taskKey:t.data.taskId,mini_program_token:t.token})));case 4:case"end":return e.stop()}}),e)})))()},reportEvent:function(){var t=this;return a(n().mark((function e(){var a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.handleCommonParams();case 2:return a=e.sent,e.abrupt("return",(0,i.reportEvent)(r(r({},a),{},{taskKey:t.data.taskId,taskNo:t.taskNo,eventType:1,mini_program_token:t.token})));case 4:case"end":return e.stop()}}),e)})))()},getTask:function(){var t=this;return a(n().mark((function e(){var a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.handleCommonParams();case 2:return a=e.sent,e.abrupt("return",(0,i.getTask)(r(r({},a),{},{taskKeys:[t.data.taskId],mini_program_token:t.token})));case 4:case"end":return e.stop()}}),e)})))()},handleCommonParams:function(){var t=this;return a(n().mark((function e(){var r,a;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data.lancer.pageInfo.pageId,e.next=3,t.getUserInfoByLocal();case 3:return e.next=5,t.getRiskParams();case 5:return a=e.sent,e.abrupt("return",{userType:"MT",userId:t.userId,uuid:t.uuid,pageId:r,riskForm:(n=JSON.stringify(a),s=void 0,i=void 0,s=String(n),i=u.utf8.parse(s),u.base64.stringify(i))});case 7:case"end":return e.stop()}var n,s,i}),e)})))()},getRiskParams:function(){var t=p.globalData||{},e=t.uuid,r=t.userId,n=t.openId,a=t.openIdCipher;return new Promise((function(t){p.finger?p.finger.then((function(s){s.finger.g((function(s){t({uuid:e,wechatFingerprint:s,openid:n,expoId:a,version:"8.39.103",platform:13,app:214,userid:r,versionNum:"2.0",accessId:1157,accessToken:"judgeEnterActivityShow_257_1157"})}))})).catch((function(){t({})})):t({})}))},dataInit:function(){this.token?this.getLotteryData():this.updateBtnStatus(c.LOTTERY,{lotteryBtnNum:1})},getLotteryData:function(){var t=this;return a(n().mark((function e(){var r;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getUserInfo();case 2:return e.next=4,t.requestSecret();case 4:r=e.sent,t.updateDrawStatus({lotteryData:r,id:t.data.secretId});case 6:case"end":return e.stop()}}),e)})))()},receiveShareTask:function(t){var e=this;return a(n().mark((function r(){var a,s,o,u,c,d,p,l;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=t.lotteryData,s=t.id,o=t.lotteryStatus,s===e.data.secretId){r.next=3;break}return r.abrupt("return");case 3:if(o!==i.LOTTERY_STATUS.HAS_SHARE_CHANCE){r.next=10;break}return u=e.data.lancer,r.next=7,e.receiveAndOpUserTask();case 7:c=r.sent,d=c.code,p=c.data,0===d&&(l=p.taskReceiveTime,u.event.emit("updateLimitTimer",l));case 10:e.lotteryData=a;case 11:case"end":return r.stop()}}),r)})))()},updateBtnStatusListen:function(){var t=this;return a(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.lotteryData){e.next=4;break}t.updateDrawStatus({lotteryData:t.lotteryData,id:t.data.secretId}),e.next=8;break;case 4:return e.next=6,t.requestSecret();case 6:t.lotteryData=e.sent,t.updateDrawStatus({lotteryData:t.lotteryData,id:t.data.secretId});case 8:case"end":return e.stop()}}),e)})))()},updateDrawStatus:function(t){var e=this;return a(n().mark((function r(){var a,s,o,u,d,p,l,h,f,m,T,S,I,v,k,b,g,E,y,x;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=t.lotteryData,s=t.id,t.lotteryStatus,s===e.data.secretId){r.next=3;break}return r.abrupt("return");case 3:if(o=e.data.lancer,d=(u=a||{}).code,p=u.data,0===d&&p||e.updateBtnStatus(c.NO_CHANCE_SHARE,{limitShareTimer:0}),h=(l=p||{}).drawLimitCount,f=l.fixedCount,e.fixedCount=f,!(h>0)){r.next=14;break}e.button_type=c.LOTTERY,o.event.emit("updateDrawStatus",{lotteryData:a,id:s}),e.updateBtnStatus(e.button_type,{lotteryBtnNum:h}),r.next=28;break;case 14:if(0!==h){r.next=28;break}return r.next=17,e.getTask();case 17:if(r.t0=r.sent,r.t0){r.next=20;break}r.t0={};case 20:S=r.t0,I=S.data,v=I[0],b=(k=v||{}).taskNo,g=k.taskStatus,E=k.subTasks,y=k.taskReceiveTime,e.taskNo=b,E&&E.some((function(t){return t.subTaskStatus===i.UserSubTaskStatus.REACHED}))?(T=c.NO_CHANCE_SHARE,m=0):g===i.UserTaskStatus.RECEIVED?((x=60*e.data.limitTimer*1e3-(Date.now()-y))>0&&(e.timer&&clearTimeout(e.timer),e.timer=setTimeout((function(){e.updateBtnStatus(c.LIMIT_TIMEOUT_SHARE,{limitShareTimer:0})}),x)),Date.now()>y+60*e.data.limitTimer*1e3?(T=c.LIMIT_TIMEOUT_SHARE,m=0):(T=c.LIMIT_SHARE,m=y+60*e.data.limitTimer*1e3),y||(T=c.LIMIT_NOTIME_SHARE,m=0)):(T=c.NO_CHANCE_SHARE,m=0),e.updateBtnStatus(T,{limitShareTimer:m});case 28:e.hasEmitFixedCnt||(o.event.emit("lotteryFixedCount",f),e.hasEmitFixedCnt=!0);case 29:case"end":return r.stop()}}),r)})))()},updateBtnStatus:function(r,n){var a=this.data,s=a.limitShareText,i=a.limitExpireText,o=a.defaultNotimeText,u=a.lotteryBtnText,p=a.noShareTaskBtnText,l=a.shareSuccessText,h=a.lancer;if(this.button_type=r,r===c.LOTTERY){var f=n.lotteryBtnNum,m=u.split("x#num"),T=e(m,1)[0];this.setData({showLotteryBtn:!0,showShareBtn:!1,showAnimation:!1,letteryBtnLeft:T,lotteryBtnNum:f})}else if(r===c.SHARE_SUCESS){var S=n.textNum,I=l.split("x#num"),v=e(I,1)[0],k=u.split("x#num"),b=e(k,1)[0];console.log("reportShareResult",v,b),this.setData({showLotteryBtn:!0,showAnimation:!0,showShareBtn:!1,text1:v,text2:b,textNum:S})}else{var g,E,y,x=n.limitShareTimer;if(r===c.NO_CHANCE_SHARE)g=p,E="",y=0;else{var _=t(t(t({},c.LIMIT_SHARE,s),c.LIMIT_NOTIME_SHARE,o+s),c.LIMIT_TIMEOUT_SHARE,i)[r]||i;y=[c.LIMIT_SHARE,c.LIMIT_NOTIME_SHARE].includes(r)?2:1;var L=_.split("#num"),w=e(L,2);g=w[0],E=w[1]}this.setData({showShareBtn:!0,showLotteryBtn:!1,showAnimation:!1,shareType:r,limitShareTimer:x,shareBtnLeft:g,shareBtnRight:E,shareBtnNum:y})}var A=d[r];h&&h.lxReport({type:"MV",bid:"b_69ils2yr",valLab:{button_status:A}})},getLogin:function(){return a(n().mark((function t(){var e,r,a,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(p.accountSDK){t.next=2;break}return t.abrupt("return",{userId:-1,token:""});case 2:return t.prev=2,t.next=5,p.accountSDK.login({});case 5:return e=p.globalData,r=e.userId,a=e.token,s=e.openId,t.abrupt("return",{userId:r,token:a,openId:s});case 9:return t.prev=9,t.t0=t.catch(2),t.abrupt("return",{userId:-1,token:""});case 12:case"end":return t.stop()}}),t,null,[[2,9]])})))()},getUserInfoByLocal:function(){var t=this;return a(n().mark((function e(){var r,a,s,i,o;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=p.globalData,a=r.userId,s=r.token,i=r.openId,o=r.uuid,s&&a){e.next=3;break}return e.abrupt("return",p.accountSDK.silentLogin().then((function(){var e=p.globalData,r=e.userId,n=e.token,a=e.openId,s=e.uuid;t.userId=r,t.token=n,t.openId=a,t.uuid=s})));case 3:t.userId=a,t.token=s,t.openId=i,t.uuid=o;case 7:case"end":return e.stop()}}),e)})))()},getUserInfo:function(){var t=arguments,e=this;return a(n().mark((function r(){var a,s,i,o,u;return n().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!(t.length>0&&void 0!==t[0]&&t[0])){r.next=15;break}return r.next=4,e.getLogin();case 4:a=r.sent,s=a.userId,i=a.token,o=a.openId,u=p.globalData.uuid,e.userId=s,e.token=i,e.openId=o,e.uuid=u,r.next=16;break;case 15:e.getUserInfoByLocal();case 16:case"end":return r.stop()}}),r)})))()},requestSecret:function(){var t="".concat((0,s.getHost)(this.env),"/topcube/api/toc/drawLottery/drawLotterySurplus");return o.request({data:{drawLotterySecret:this.data.secretId,sourceType:"MEI_TUAN",userId:this.userId,ecube_sid:this.token,mini_program_token:this.token,openId:this.openId},url:t}).then((function(t){if(t&&t.data)return t.data}))},handleGoLottery:function(t){var e=this;if(!this.data.isButtonDisabled){this.data.isButtonDisabled=!0;var r=this.data.lancer;try{if((p.globalData||{}).token?this.goToLottery():this.getLogin().then((function(t){t&&t.token?(e.getUserInfoByLocal(),e.goToLottery()):o.showToast({title:"登录失败，请稍后重试",icon:"none"})})).catch((function(){o.showToast({title:"登录失败，请稍后重试",icon:"none"})})),!t)return;var n=d[this.button_type];r&&r.lxReport({type:"MC",bid:"b_1cuif8hx",valLab:{button_status:n},tag:!0,ctx:this})}catch(t){console.error("抽奖按钮",t)}finally{this.data.isButtonDisabled=!1}}},goToLottery:function(){this.data.lancer.event.emit("lotteryPop",{from:"shareIncentiveBtn"})},onLottery:function(t){var e=t.id,r=t.code;e===this.data.secretId&&0===r&&this.reportLotterySuc()},reportLotterySuc:function(){var t="".concat((0,s.getWebHost)(this.env),"/marketing/shengqian/winningRaffle");o.request({url:t,method:"POST",data:{playId:this.data.secretId}})},handleShareTask:function(t){var e=t.currentTarget.dataset.from,r=this.data.lancer;[c.LIMIT_SHARE,c.LIMIT_TIMEOUT_SHARE,c.LIMIT_NOTIME_SHARE].includes(e)&&(this.openShare=!0);var n=d[e];r&&r.lxReport({type:"MC",bid:"b_1cuif8hx",valLab:{button_status:n},tag:!0,ctx:this})},reportShareResult:function(){var t=this;return a(n().mark((function e(){var r,a,s,o,u,c,d,p,l;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,t.reportEvent();case 3:if(r=e.sent,s=(a=r||{}).code,o=a.data,0!==s){e.next=12;break}return u=(o||{}).subTasks,c=u.filter((function(t){return t.subTaskStatus===i.UserSubTaskStatus.REACHED})),console.log("reachedTask",c),d=c[0]||{},p=d.prizeDisplayDetail,l=p&&p.number||1,e.abrupt("return",l);case 12:return e.abrupt("return",null);case 15:return e.prev=15,e.t0=e.catch(0),e.abrupt("return",null);case 18:case"end":return e.stop()}}),e,null,[[0,15]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/lottery-share-task-btn/index.js'});require("lancer-async/components/lottery-share-task-btn/index.js");$gwx14_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_42 || [];
function gz$gwx14_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'winner-container'])
Z([[7],[3,'showSwiper']])
Z([3,'true'])
Z([3,'handleSwiperChange'])
Z(z[2])
Z([3,'avatar-swiper'])
Z([[7],[3,'currentIndex']])
Z([3,'2'])
Z([3,'500'])
Z([3,'2000'])
Z([3,'32rpx'])
Z([[7],[3,'displayAvatars']])
Z([3,'index'])
Z([[12],[[6],[[7],[3,'lottery']],[3,'isAdjoin']],[[5],[[5],[[5],[[6],[[7],[3,'displayAvatars']],[3,'length']]],[[7],[3,'index']]],[[7],[3,'currentIndex']]]])
Z([a,[3,'avatar-img '],[[2,'?:'],[[2,'==='],[[7],[3,'currentIndex']],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'current-avatar-animation'],[1,'']]])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_42=true;
var x=['./lancer-async/components/lottery-winner-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_42_1()
var f7O=_n('view')
_rz(z,f7O,'class',0,e,s,gg)
var c8O=_v()
_(f7O,c8O)
if(_oz(z,1,e,s,gg)){c8O.wxVkey=1
var h9O=_mz(z,'swiper',['autoplay',2,'bindchange',1,'circular',2,'class',3,'current',4,'displayMultipleItems',5,'duration',6,'interval',7,'nextMargin',8],[],e,s,gg)
var o0O=_v()
_(h9O,o0O)
var cAP=function(lCP,oBP,aDP,gg){
var eFP=_v()
_(aDP,eFP)
if(_oz(z,13,lCP,oBP,gg)){eFP.wxVkey=1
var bGP=_mz(z,'image',['class',14,'src',1],[],lCP,oBP,gg)
_(eFP,bGP)
}
eFP.wxXCkey=1
eFP.wxXCkey=3
return aDP
}
o0O.wxXCkey=4
_2z(z,11,cAP,e,s,gg,o0O,'item','index','index')
_(c8O,h9O)
}
var oHP=_n('slot')
_(f7O,oHP)
c8O.wxXCkey=1
c8O.wxXCkey=3
_(r,f7O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/lottery-winner-info/index.wxml'] = [$gwx14_XC_42, './lancer-async/components/lottery-winner-info/index.wxml'];else __wxAppCode__['lancer-async/components/lottery-winner-info/index.wxml'] = $gwx14_XC_42( './lancer-async/components/lottery-winner-info/index.wxml' );
	;__wxRoute = "lancer-async/components/lottery-winner-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/lottery-winner-info/index.js";define("lancer-async/components/lottery-winner-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/getHost.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{secretId:{type:String,value:"c4b23f2014"},defaultImageUrl:{type:String,value:"https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png%40120w_120h_1e_1c_80q"},winnerText:{type:String,value:"万人已中奖"},winnerTextSize:{type:String,value:"20"},winnerTextColor:{type:String,value:"#FFFFFF"},lancer:Object},data:{displayAvatars:[],currentIndex:0,showSwiper:!0},lifetimes:{attached:function(){var e=(this.data.lancer.pageInfo||{}).pageId;this.env=(0,n.getEnv)(e),this.renderWinnerInfo()}},pageLifetimes:{show:function(){this.renderWinnerInfo()},hide:function(){this.setData({showSwiper:!1})}},methods:{handleSwiperChange:function(e){this.setData({currentIndex:e.detail.current})},renderWinnerInfo:function(){var n=this;return t(e().mark((function t(){var r,a,i,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getWinnerInfo();case 2:r=e.sent,a=r.winnerCount,i=r.latestWinnerList,s=n.data.lancer,u=a>1e3?Math.floor(a/1e3)/10:.1,n.allAvatars=i.map((function(e){return e.avatarUrl})),n.setData({winnerNum:u,displayAvatars:n.allAvatars,showSwiper:!0,currentIndex:0}),s&&s.lxReport({type:"MV",bid:"b_jpcymlrw",valLab:{}});case 10:case"end":return e.stop()}}),t)})))()},getWinnerInfo:function(){var a=this;return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i="".concat((0,n.getWebHost)(a.env),"/marketing/shengqian/getRaffleInfo"),e.abrupt("return",r.request({url:i,method:"GET",data:{playId:a.properties.secretId}}).then((function(e){var t=(e.data||{}).data,n=Array.from({length:6},(function(){return{avatarUrl:a.data.defaultImageUrl}}));return{winnerCount:(null==t?void 0:t.winnerCount)||1e3,latestWinnerList:((null==t?void 0:t.latestWinnerList)||[]).length<3?n:t.latestWinnerList}})));case 2:case"end":return e.stop()}}),t)})))()}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/lottery-winner-info/index.js'});require("lancer-async/components/lottery-winner-info/index.js");$gwx14_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_43 || [];
function gz$gwx14_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'popup__wrap'])
Z([a,[3,'animation: '],[[7],[3,'speed']],[3,'s linear slideInUp;']])
Z([[7],[3,'isCLose']])
Z([3,'close'])
Z([3,'popup__close popup__close--default'])
Z([3,'btn'])
Z([[7],[3,'closeBtn']])
Z([a,[3,'z-index: '],[[7],[3,'zIndexClose']],[3,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_43=true;
var x=['./lancer-async/components/mtpt-buttom-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_43_1()
var oJP=_v()
_(r,oJP)
if(_oz(z,0,e,s,gg)){oJP.wxVkey=1
var fKP=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,3,e,s,gg)){cLP.wxVkey=1
var hMP=_mz(z,'image',['catchtap',4,'class',1,'data-type',2,'src',3,'style',4],[],e,s,gg)
_(cLP,hMP)
}
var oNP=_n('slot')
_(fKP,oNP)
cLP.wxXCkey=1
cLP.wxXCkey=3
_(oJP,fKP)
}
oJP.wxXCkey=1
oJP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-buttom-popup/index.wxml'] = [$gwx14_XC_43, './lancer-async/components/mtpt-buttom-popup/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-buttom-popup/index.wxml'] = $gwx14_XC_43( './lancer-async/components/mtpt-buttom-popup/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-buttom-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-buttom-popup/index.js";define("lancer-async/components/mtpt-buttom-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{autoShow:Boolean,isCLose:Boolean,anotherArea:Boolean,closeBtn:String,backgroundColor:String,borderRadius:Number,height:Number,scrollHeight:Number,zIndex:Number,speed:String,padding:Object,val_lab:Array,zIndexClose:Number,isOutermost:Boolean,compUuid:String,lancer:Object},data:{visible:!1},lifetimes:{attached:function(){this.setData({visible:this.data.autoShow})},ready:function(){var e=this,t=this.data,a=t.lancer,o=t.compUuid,i=o?"".concat(o,"__bottom_popup_show"):"bottom_popup_show";a.event.on(i,(function(){e.setData({visible:!0},(function(){e.setPageStyle("hidden")})),a.event.emit("getPrizeStatusList")}))}},methods:{close:function(e){var t=this,a=e.currentTarget.dataset.type,o=this.data,i=o.anotherArea,s=o.isCLose;"mask"===a&&!i||"btn"===a&&!s||this.setData({visible:!1},(function(){t.setPageStyle("auto")}))},setPageStyle:function(t){e.setPageStyle({style:{overflow:t}})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-buttom-popup/index.js'});require("lancer-async/components/mtpt-buttom-popup/index.js");$gwx14_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_44 || [];
function gz$gwx14_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'appUrl']])
Z([3,'callAppError'])
Z([3,'gotoApp'])
Z([3,'btn'])
Z([3,'launchApp'])
Z([a,[3,'width: '],[[7],[3,'width']],[3,'rpx; height: '],[[7],[3,'height']],[3,'rpx; padding: 0; line-height: '],[[7],[3,'height']],[3,'rpx; border-radius: '],[[7],[3,'borderRaius']],[3,'rpx; background:'],[[7],[3,'bgColor']],[3,' url('],[[7],[3,'textBgImg']],[3,');  color: '],[[7],[3,'textColor']],[3,';']])
Z([[7],[3,'textButton']])
Z([3,'img'])
Z([3,'scaleToFill'])
Z([[7],[3,'bgImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_44=true;
var x=['./lancer-async/components/mtpt-call-app-bg/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_44_1()
var oPP=_mz(z,'button',['appParameter',0,'binderror',1,'bindtap',1,'class',2,'openType',3,'style',4],[],e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,6,e,s,gg)){lQP.wxVkey=1
}
else{lQP.wxVkey=2
var aRP=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(lQP,aRP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
_(r,oPP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-call-app-bg/index.wxml'] = [$gwx14_XC_44, './lancer-async/components/mtpt-call-app-bg/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-call-app-bg/index.wxml'] = $gwx14_XC_44( './lancer-async/components/mtpt-call-app-bg/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-call-app-bg/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-call-app-bg/index.js";define("lancer-async/components/mtpt-call-app-bg/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bgImage:String,gotoAppText:String,targetPage:String,lch:String,cid:String,width:Number,height:Number,borderRaius:Number,textButton:Boolean,textContent:String,bgColor:String,textColor:String,textBgImg:String,btnBid:String,lancer:Object},data:{appUrl:""},attached:function(){var t=this.data,e=t.targetPage,n=t.lch;this.setData({appUrl:"imeituan://www.meituan.com/web?notitlebar=1&wkwebview=1&singleton=1&url=".concat(encodeURIComponent(e),"&lch=").concat(n)})},methods:{gotoApp:function(){var t=this.data,e=t.btnBid,n=t.lancer;n&&n.lxReport({type:"MC",bid:e,val:{}})},callAppError:function(t){console.log(t.detail.errMsg)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-call-app-bg/index.js'});require("lancer-async/components/mtpt-call-app-bg/index.js");$gwx14_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_45 || [];
function gz$gwx14_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'iconItem'])
Z([3,'jumpUrl'])
Z([a,[3,'icon-item '],[[2,'?:'],[[7],[3,'isFixMargin']],[1,'icon-item__fixedmargin'],[1,'']]])
Z([[7],[3,'app_id']])
Z([[7],[3,'img']])
Z([[7],[3,'index']])
Z([[7],[3,'main_title']])
Z([[7],[3,'jump_url']])
Z([3,'icon-img'])
Z([3,'aspectFill'])
Z(z[4])
Z([[7],[3,'items']])
Z([3,'testclass'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'isFixMargin',[[2,'>='],[[6],[[7],[3,'items']],[3,'length']],[1,5]]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_45=true;
var x=['./lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml'];d_[x[0]]={}
d_[x[0]]["iconItem"]=function(e,s,r,gg){
var z=gz$gwx14_XC_45_1()
var b=x[0]+':iconItem'
r.wxVkey=b
gg.f=$gdc(f_["./lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',1,'class',1,'data-appid',2,'data-img',3,'data-index',4,'data-main_title',5,'data-url',6],[],e,s,gg)
var xC=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_45_1()
var eTP=_v()
_(r,eTP)
var bUP=function(xWP,oVP,oXP,gg){
var cZP=_v()
_(oXP,cZP)
var h1P=_oz(z,14,xWP,oVP,gg)
var o2P=_gd(x[0],h1P,e_,d_)
if(o2P){
var c3P=_1z(z,13,xWP,oVP,gg) || {}
var cur_globalf=gg.f
cZP.wxXCkey=3
o2P(c3P,c3P,cZP,gg)
gg.f=cur_globalf
}
else _w(h1P,x[0],1,538)
return oXP
}
eTP.wxXCkey=2
_2z(z,11,bUP,e,s,gg,eTP,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml'] = [$gwx14_XC_45, './lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml'] = $gwx14_XC_45( './lancer-async/components/mtpt-dacu-icons/dacu-icon/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-dacu-icons/dacu-icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-dacu-icons/dacu-icon/index.js";define("lancer-async/components/mtpt-dacu-icons/dacu-icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../utils/pt-report.js"),e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),r={item_MV:"b_cube_akmko2sg_mv",item_MC:"b_cube_akmko2sg_mc"};Component({properties:{items:{type:Array,default:[]},lancer:Object},lifetimes:{attached:function(){this.lxReportStatus={},this.observe=null,this.initIntersectionObservers(),this.lxReportFunc("MV","b_0ecslsqv",{icon_count:this.properties.items.length},!0)},detached:function(){this.observe.disconnect()}},methods:{initIntersectionObservers:function(){this.observe=this.createIntersectionObserver({observeAll:!0}),this.observe.relativeTo(".icon-wrap",{right:1}).observe(".icon-item",this.handleChangeIntersection.bind(this))},handleChangeIntersection:function(t){if(t.intersectionRatio>0){var e=(t.dataset||{}).index;this.lxReportStatus[e]||(this.lxReportStatus[e]=!0,this.lxReportItem("MV",t.dataset)),this.checkAllReported()}},checkAllReported:function(){var t=this,e=Object.keys(this.lxReportStatus);e.length===this.properties.items.length&&e.every((function(e){return t.lxReportStatus[e]}))&&this.observe.disconnect()},jumpUrl:function(t){var r=this,i=t.currentTarget.dataset,n=i.url,o=i.appid;this.lxReportMCItem(t.currentTarget.dataset),o?e.openEmbeddedMiniProgram({appId:o,path:n,fail:function(){r.jumpErrorReport({url:n,appId:o})}}):n?e.navigateTo({url:n,fail:function(){r.jumpErrorReport({url:n,appId:o}),e.switchTab({url:n})}}):this.jumpErrorReport({url:n,appId:o})},jumpErrorReport:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,t.reportCustomError)("lancer-dacu-icon-jump-error",{msg:JSON.stringify(e),level:"error"},!0)},lxReportMCItem:function(t){this.lxReportItem("MC",t),this.lxReportFunc("MC","b_felf50av",{icon_count:this.properties.items.length},!0)},lxReportItem:function(t,e){var i=e||{},n=i.appid,o=i.main_title,s=i.index,p=i.img,a=i.url,c=r["item_".concat(t)];this.lxReportFunc(t,c,{appid:n,class_title:o,item_index:s,pic_url:p,url:a},"MC"===t)},lxReportFunc:function(t,e,r){var i=arguments.length>3&&void 0!==arguments[3]&&arguments[3],n=this.properties.lancer;n.lxReport&&n.lxReport({type:t,bid:e,valLab:r,tag:i,ctx:this})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-dacu-icons/dacu-icon/index.js'});require("lancer-async/components/mtpt-dacu-icons/dacu-icon/index.js");$gwx14_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_46 || [];
function gz$gwx14_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'icons']],[[2,'>='],[[6],[[7],[3,'icons']],[3,'length']],[1,3]]])
Z([[7],[3,'icons']])
Z([[7],[3,'lancer']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_46=true;
var x=['./lancer-async/components/mtpt-dacu-icons/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_46_1()
var l5P=_v()
_(r,l5P)
if(_oz(z,0,e,s,gg)){l5P.wxVkey=1
var a6P=_mz(z,'dacu-icon',['items',1,'lancer',1],[],e,s,gg)
_(l5P,a6P)
}
l5P.wxXCkey=1
l5P.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-dacu-icons/index.wxml'] = [$gwx14_XC_46, './lancer-async/components/mtpt-dacu-icons/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-dacu-icons/index.wxml'] = $gwx14_XC_46( './lancer-async/components/mtpt-dacu-icons/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-dacu-icons/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-dacu-icons/index.js";define("lancer-async/components/mtpt-dacu-icons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{icons:{type:Array,value:[]},lancer:Object,module_bgimg:{type:String,value:""}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-dacu-icons/index.js'});require("lancer-async/components/mtpt-dacu-icons/index.js");$gwx14_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_47 || [];
function gz$gwx14_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'redpacket-mask-v2'])
Z([3,'closeModalV2'])
Z([3,'_img close-btn'])
Z([3,'widthFix'])
Z([3,'https://p1.meituan.net/travelcube/bb6407612b60f3a190667d9b76c0a6b01177.png'])
Z([3,'coupon-content'])
Z([[7],[3,'showCoupon']])
Z([3,'_div item-content'])
Z([[7],[3,'index']])
Z([[7],[3,'coupon']])
Z([3,'_div item-money'])
Z([3,'_div money'])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'coupon']],[3,'couponValue']],[1,0]],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponValue']],[1,'?']]])
Z([[6],[[7],[3,'coupon']],[3,'couponText']])
Z([[6],[[7],[3,'coupon']],[3,'couponTypeDesc']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'beginTime']],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'couponType']],[1,'MAOYAN_MOVIE_COUPON']]])
Z([[2,'!'],[[7],[3,'showCoupon']]])
Z([3,'btns'])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'btnText']])
Z([3,'handleLotteryPopup'])
Z([3,'item-share-v2 btn'])
Z([[6],[[7],[3,'coupon']],[3,'btnType']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'share']],[1,'share'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'share']])
Z([3,'icon'])
Z([3,'http://p1.meituan.net/ruler/ff653c88e6f1d39f202b84c6c459fb16760.png'])
Z([[7],[3,'limitShareTimer']])
Z(z[27])
Z([[2,'==='],[[6],[[7],[3,'coupon']],[3,'btnType']],[1,'lottery']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_47=true;
var x=['./lancer-async/components/mtpt-direct-lottery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_47_1()
var e8P=_n('view')
_rz(z,e8P,'class',0,e,s,gg)
var o0P=_mz(z,'image',['bindtap',1,'class',1,'mode',2,'src',3],[],e,s,gg)
_(e8P,o0P)
var xAQ=_n('view')
_rz(z,xAQ,'class',5,e,s,gg)
var oBQ=_v()
_(xAQ,oBQ)
if(_oz(z,6,e,s,gg)){oBQ.wxVkey=1
var cDQ=_mz(z,'view',['class',7,'data-index',1,'data-param',2],[],e,s,gg)
var oFQ=_n('view')
_rz(z,oFQ,'class',10,e,s,gg)
var oHQ=_n('view')
_rz(z,oHQ,'class',11,e,s,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,12,e,s,gg)){lIQ.wxVkey=1
}
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,13,e,s,gg)){aJQ.wxVkey=1
}
lIQ.wxXCkey=1
aJQ.wxXCkey=1
_(oFQ,oHQ)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,14,e,s,gg)){cGQ.wxVkey=1
}
cGQ.wxXCkey=1
_(cDQ,oFQ)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,15,e,s,gg)){hEQ.wxVkey=1
}
hEQ.wxXCkey=1
_(oBQ,cDQ)
}
var fCQ=_v()
_(xAQ,fCQ)
if(_oz(z,16,e,s,gg)){fCQ.wxVkey=1
}
oBQ.wxXCkey=1
fCQ.wxXCkey=1
_(e8P,xAQ)
var tKQ=_n('view')
_rz(z,tKQ,'class',17,e,s,gg)
var eLQ=_v()
_(tKQ,eLQ)
if(_oz(z,18,e,s,gg)){eLQ.wxVkey=1
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,19,e,s,gg)){bMQ.wxVkey=1
var oNQ=_mz(z,'button',['bind:tap',20,'class',1,'data-type',2,'openType',3],[],e,s,gg)
var xOQ=_v()
_(oNQ,xOQ)
if(_oz(z,24,e,s,gg)){xOQ.wxVkey=1
var cRQ=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(xOQ,cRQ)
var fQQ=_v()
_(xOQ,fQQ)
if(_oz(z,27,e,s,gg)){fQQ.wxVkey=1
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,28,e,s,gg)){hSQ.wxVkey=1
}
hSQ.wxXCkey=1
}
fQQ.wxXCkey=1
}
var oPQ=_v()
_(oNQ,oPQ)
if(_oz(z,29,e,s,gg)){oPQ.wxVkey=1
}
xOQ.wxXCkey=1
xOQ.wxXCkey=3
oPQ.wxXCkey=1
_(bMQ,oNQ)
}
bMQ.wxXCkey=1
bMQ.wxXCkey=3
}
else{eLQ.wxVkey=2
}
eLQ.wxXCkey=1
eLQ.wxXCkey=3
_(e8P,tKQ)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,30,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
_(r,e8P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-direct-lottery/index.wxml'] = [$gwx14_XC_47, './lancer-async/components/mtpt-direct-lottery/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-direct-lottery/index.wxml'] = $gwx14_XC_47( './lancer-async/components/mtpt-direct-lottery/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-direct-lottery/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-direct-lottery/index.js";define("lancer-async/components/mtpt-direct-lottery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Arrayincludes");var a=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),i=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),s=require("../../utils/getHost.js"),u=require("../../utils/task-center.js"),c=require("../../utils/utils.js"),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),d=0,p=2,m={base64:require("../../../npm/crypto-js/enc-base64.js"),utf8:require("../../../npm/crypto-js/enc-utf8.js")},h=getApp();h.Lancer.config;Component({properties:{lotteryID:{type:String,value:""},closeModalEvent:String,lancer:{type:Object}},data:{sourceType:"MEI_TUAN",showTip:!1,imgUrl:"https://p0.meituan.net/travelcube/47221e80c5f01d6db4426d70ceaa6b02343559.png@750w_80q",title:"",desc:"",showMask:!1,coupons:[],bids:{},showTipStatus:!1,totalAmountNum:0,maxHeight:510,statusTextColor:"#4c4e50",tips:"",showJumpBtn:!1,btnText:"立即去使用",jumpBtnColor:"#fff",jumpUrl:"",showTotalAmount:!1,totalAmount:{text:"优惠券已入账",subText:"快去使用吧",color:"#fff"},jumpClose:!1,alreadyStatus:!1,alreadyLink:"",aleadyButtonColor:"#FF9900",timer:null,showError:!1,clearAnimationFrame:!1,showTimeoutText:!1,noTimeoutText:"内分享好友再抽 2 次",timeoutText:"分享好友再抽 1 次",defaultNotimeText:"10分钟"},attached:function(){var t=this;try{var e=this.data.lancer,a=(e.pageInfo||{}).pageId;this.env=(0,s.getEnv)(a),this.drawListen=this.draw.bind(this),this.setTipInfoListen=function(e){var a=e.code,n=e.data,r=e.msg;t.setTipInfo(a,n,r)},e.event.on("drawDirectLottery",this.drawListen),e.event.on("directLotterySetTipInfo",this.setTipInfoListen),this.setScaleRatio()}catch(t){console.error("error",t)}},detached:function(){var t=this.data.lancer;t.event.off("drawDirectLottery",this.drawListen),t.event.off("directLotterySetTipInfo",this.setTipInfoListen)},methods:{setScaleRatio:function(){var t=this;l.getSystemInfo({success:function(e){var a=e.windowHeight/e.windowWidth;t.setData({scaleRatio:a/(1624/750)})}})},draw:function(){this.drawPrize("NORMAL_DRAW")},drawPrize:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"NORMAL_DRAW";this.disabled||(this.disabled=!0,this.drawLotteryRequest(e,(function(e){t.disabled=!1,t.data.lancer.event.emit("lotteryRequest",e),t.handlelotteryStatus()})))},drawLotteryRequest:function(t,e){var a=this;return r(n().mark((function r(){var o,u,c,l,d,p,b,T,f,y,g,v,_,S,w;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(n.prev=0,h.login&&h.globalData&&h.globalData.token){n.next=4;break}return console.error("未登录，抽奖失败"),n.abrupt("return",e({code:1001,msg:"未登录，抽奖失败"}));case 4:return n.next=6,i.getCityInfo();case 6:return o=n.sent,u=o.id,n.next=10,i.getLocalCity();case 10:return c=n.sent,l=c.id,n.next=14,h.getOpenId();case 14:return d=n.sent,n.next=17,a.getRiskParams();case 17:if(p=n.sent,b=h.globalData,T=b.token,f=b.userId,y=b.uuid,f){n.next=22;break}return a.disabled=!1,n.abrupt("return",e({code:1001,msg:"未登录，抽奖失败"}));case 22:g=a.data,v=g.sourceType,_=g.lotteryID,S={userId:f,ecube_sid:T,mini_program_token:T,sourceType:v,drawLotterySecret:_,drawType:"ALONE_DRAW",drawWay:t,positionCityId:l,uuid:y,visitCityId:u,openId:d},w="".concat((0,s.getHost)(a.env),"/topcube/api/toc/drawLottery/userDrawLottery?mini_program_token=").concat(T),S.riskForm=(r=JSON.stringify(p),x=void 0,L=void 0,x=String(r),L=m.utf8.parse(x),m.base64.stringify(L)),a.getDrawData(w,S,e),n.next=33;break;case 29:return n.prev=29,n.t0=n.catch(0),console.error("err",n.t0),n.abrupt("return",e({code:4e3}));case 33:case"end":return n.stop()}var r,x,L}),r,null,[[0,29]])})))()},getDrawData:function(t,e,n){var r=this;(0,o.request)({data:a({},e),url:t,method:"POST",timeout:3e3,success:function(t){t&&t.data?n(t.data):(h.owl&&r.msgReport(JSON.stringify({name:"userDrawLottery res",msg:"res none",tags:{responseType:"responseType none"}})),n({code:500,msg:"res none"}))},fail:function(){n({code:1010101010,msg:""})}})},handlelotteryStatus:function(){var t=this;return r(n().mark((function e(){var a,r,o,i,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.requestSecret();case 2:a=e.sent,r=t.data.lancer,o=a.data||{},i=o.drawLimitCount,s=o.extraCountCanGain,t.lotteryStatus=i>0?u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE:2===s?u.LOTTERY_STATUS.HAS_SHARE_CHANCE:u.LOTTERY_STATUS.NO_LOTTERY_CHANCE,r.event.emit("updateDrawStatus",{lotteryData:a,id:t.data.lotteryID,lotteryStatus:t.lotteryStatus});case 7:case"end":return e.stop()}}),e)})))()},requestSecret:function(){var t=this;return r(n().mark((function e(){var a,r,o,i,u;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=h.globalData,r=a.token,o=a.userId,i=a.openId,u="".concat((0,s.getHost)(t.env),"/topcube/api/toc/drawLottery/drawLotterySurplus"),e.abrupt("return",l.request({url:u,data:{drawLotterySecret:t.data.lotteryID,sourceType:"MEI_TUAN",userId:o,ecube_sid:r,mini_program_token:r,openId:i}}).then((function(t){if(t&&t.data)return t.data})));case 3:case"end":return e.stop()}}),e)})))()},setTipInfo:function(t,e,a){try{var n=this.data.lancer;n&&n.event.emit("game:nextBtnClick",{id:this.data.lotteryID,code:t});var r={},o={};switch(t){case 0:r.coupon=e.sendCouponResultList,this.lotteryStatus===u.LOTTERY_STATUS.HAS_SHARE_CHANCE?(o.btnType="share",o.btnText="分享再抽2次",this.button_name="限时分享任务"):this.lotteryStatus===u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE?(o.btnText="继续抽奖",o.btnType="lottery",this.button_name="去抽奖"):(o.btnText="",this.button_name="去使用");break;case 1001:case-1001:r.msg="未登录，将跳转登录",h&&h.accountSDK&&h.accountSDK.login();break;case 1003:case 1002:case 999999999:case 1010:case 1007:case 1014:case 1017:case 1004:case 1092:case 1094:r.title="再接再厉！",r.msg="很遗憾，你未能中奖~",this.lotteryStatus===u.LOTTERY_STATUS.HAS_SHARE_CHANCE?(r.btnText="限时分享再抽 2 次",r.btnType="share",this.button_name="限时分享任务"):this.lotteryStatus===u.LOTTERY_STATUS.HAS_LOTTERY_CHANCE?(r.btnText="再抽一次",r.btnType="lottery",this.button_name="去抽奖"):(r.msg="你未能中奖~\n别灰心，明天可再获得抽奖机会",r.btnText="我知道了",r.btnType="close",r.addBtnSyle=!0,this.button_name="关闭窗口");break;default:r.title=a?"参与失败":"出错啦",r.msg=a||"网络不给力，抽奖失败",r.btnText=a?"重抽一次":"再试一次",r.btnType="lottery",r.addBtnSyle=!a,this.button_name=a?"去抽奖":"再试一次"}if(r.coupon){var i=this.formate(r.coupon)[0];Object.assign(i,o),this.setData({showCoupon:!0,coupon:i})}else this.setData({showCoupon:!1,tipInfo:r});var s=r.coupon?1:0,c=s?r.coupon[0]&&r.coupon[0].couponType:"-999",l=s?r.coupon[0]&&r.coupon[0].playWayId:"-999";this.status=s,n&&n.lxReport({type:"MV",bid:"b_cube_oxhd9jyo_mv",valLab:{button_status:s?"抽奖成功":"抽奖失败",button_name:this.button_name,coupon_id:c,bu_code:l}}),n&&n.lxReport({type:"MV",bid:"b_cube_m5jwttcp_mv",valLab:{}})}catch(t){console.error("err",t)}},getRiskParams:function(){var t=h.globalData||{},e=t.uuid,a=t.userId,n=t.openId,r=t.openIdCipher,o=this.data.lancer.pageInfo,i=o.pageId,s=void 0===i?"":i,u=o.name,c=this.extractNumberFromPageId(s);return new Promise((function(t){h.finger?h.finger.then((function(o){o.finger.g((function(o){t({uuid:e,wechatFingerprint:o,openid:n,expoId:r,version:"8.39.103",platform:13,app:214,ip:"",activityId:c,activityName:u,campaignType:16,userid:a})}))})).catch((function(){t({})})):t({})}))},extractNumberFromPageId:function(t){if(!t)return console.log("pageId is undefined or null"),null;var e=t.match(/cube(\d+)/);return e?parseInt(e[1],10):(console.log("No numbers found in pageId"),null)},closeModalV2:function(){var t=this,e=this.data.lancer;this.closeModalByStatus(d,(function(){t.lotteryStatus===u.LOTTERY_STATUS.NO_LOTTERY_CHANCE&&l.showToast({icon:"none",title:"今日次数用尽 明日再来吧~",duration:1e3}),t.countdownTimer&&(clearTimeout(t.countdownTimer),t.setData({clearAnimationFrame:!0}))})),e&&e.lxReport({type:"MC",bid:"b_cube_m5jwttcp_mc",valLab:{}})},closeModalByStatus:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;this.data.lancer.event.emit("lotteryResultClose",{status:t});var a=this.data,n=a.closeModalEvent,r=a.lancer,o=(0,c.getJumpUrl)(n);(0,c.handleJump)(o,r),setTimeout((function(){e&&e()}),500)},gotoDetailV2:function(t){var e=t.currentTarget.dataset.param,a=(e||{}).couponJumpUrl;this.linkJump(a||"/pt-skyline/coupons/coupons",this.data.jumpClose);var n=(this.properties||{}).lancer;n&&n.lxReport({type:"MC",bid:"b_cube_oxhd9jyo_mc",valLab:{bu_code:e.couponType||"-999",coupon_id:e.playWayId||"-999",button_status:"抽奖成功",button_name:"去使用"},tag:!0,ctx:this})},linkJump:function(t,e){0===t.indexOf("/")?e?l.redirectTo({url:t}):l.navigateTo({url:t}):0===t.indexOf("http")?l.navigateTo({url:"/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(t))}):l.navigateTo({url:t})},handleLotteryPopup:function(t){var e=this.data.lancer,a=(t.currentTarget.dataset||{}).type;if("close"===a)this.closeModalByStatus(d);else if("lottery"===a||"share"===a){var n="lottery"===a?p:d;this.closeModalByStatus(n,(function(){e.event.emit("lotteryAgainFromPrivateMode")}))}e&&e.lxReport({type:"MC",bid:"b_cube_oxhd9jyo_mc",valLab:{button_status:this.status?"抽奖成功":"抽奖失败",button_name:this.button_name,bu_code:"-999",coupon_id:"-999"},tag:!0,ctx:this})},formate:function(t){var a=this;return t.forEach((function(t){var n=(t||{}).couponValueDesc;if(n&&n.includes("折")){var r=n.split("折"),o=e(r,1)[0];t.couponValueDesc=o,t.couponText="折"}t.beginTime=a.getDate(t.beginTime),t.endTime=a.getDate(t.endTime)})),t},getDate:function(t){if(!t)return"";var e=new Date(t),a=e.getFullYear(),n=e.getMonth()+1,r=e.getDate(),o=String(n).padStart(2,"0"),i=String(r).padStart(2,"0");return"".concat(a,".").concat(o,".").concat(i)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-direct-lottery/index.js'});require("lancer-async/components/mtpt-direct-lottery/index.js");$gwx14_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_48 || [];
function gz$gwx14_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-banner-container'])
Z([3,'left'])
Z([3,'draw-chances-text text-overflow'])
Z([[2,'||'],[[2,'>'],[[7],[3,'drawLimitCount']],[1,0]],[[2,'==='],[[7],[3,'drawLimitCount']],[1,'99+']]])
Z([[2,'<='],[[7],[3,'drawLimitCount']],[1,0]])
Z([3,'goPrize'])
Z([3,'go-prize-btn-container btn-container text-overflow'])
Z([3,'go-prize-btn'])
Z([3,'heightFix'])
Z([[7],[3,'goPrizeImg']])
Z([3,'right'])
Z(z[3])
Z([3,'debounceHandleLottery'])
Z([3,'go-lottery-btn-container btn-container'])
Z([3,'go-lottery-btn'])
Z(z[8])
Z([[7],[3,'goLotteryBtn']])
Z(z[4])
Z(z[14])
Z(z[8])
Z([[7],[3,'comeTomorrowBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_48=true;
var x=['./lancer-async/components/mtpt-lottery-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_48_1()
var cUQ=_n('view')
_rz(z,cUQ,'class',0,e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',1,e,s,gg)
var lWQ=_n('view')
_rz(z,lWQ,'class',2,e,s,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,3,e,s,gg)){aXQ.wxVkey=1
}
var tYQ=_v()
_(lWQ,tYQ)
if(_oz(z,4,e,s,gg)){tYQ.wxVkey=1
}
aXQ.wxXCkey=1
tYQ.wxXCkey=1
_(oVQ,lWQ)
var eZQ=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var b1Q=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(eZQ,b1Q)
_(oVQ,eZQ)
_(cUQ,oVQ)
var o2Q=_n('view')
_rz(z,o2Q,'class',10,e,s,gg)
var x3Q=_v()
_(o2Q,x3Q)
if(_oz(z,11,e,s,gg)){x3Q.wxVkey=1
var f5Q=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var c6Q=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(f5Q,c6Q)
_(x3Q,f5Q)
}
var o4Q=_v()
_(o2Q,o4Q)
if(_oz(z,17,e,s,gg)){o4Q.wxVkey=1
var h7Q=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(o4Q,h7Q)
}
x3Q.wxXCkey=1
x3Q.wxXCkey=3
o4Q.wxXCkey=1
o4Q.wxXCkey=3
_(cUQ,o2Q)
_(r,cUQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-lottery-banner/index.wxml'] = [$gwx14_XC_48, './lancer-async/components/mtpt-lottery-banner/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-lottery-banner/index.wxml'] = $gwx14_XC_48( './lancer-async/components/mtpt-lottery-banner/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-lottery-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-lottery-banner/index.js";define("lancer-async/components/mtpt-lottery-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/debounce.js"),a=require("../../utils/getHost.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),i=getApp(),o=i.Lancer.config;Component({properties:{secretId:{type:String,value:""},none:{type:String},additional:{type:String},drawText:{type:Object,value:function(){return{text:"剩余抽奖次数 #num# 次",size:30,color:"#aaa"}},observer:function(t){this.updateTextParts(t.text)}},lancer:{type:Object,value:null},goPrizeImg:{type:String,value:""},prizeUrl:{type:String,value:""},goLotteryBtn:{type:String,value:""},comeTomorrowBtn:{type:String,value:""}},observers:{secretId:function(){this.dataInit()}},data:{drawLotteryLimitType:"",drawLimitCount:1,extraCountCanGain:1,fixedCount:1,drawTextString:"",drawTextLeft:"",drawTextRight:"",isButtonDisabled:!1},ready:function(){console.log("🚀 ~ drawing-times ~ ready:");var t=this.properties.lancer;t&&t.lxReport({type:"MV",bid:"b_5k8thx9a",valLab:{}}),t&&t.lxReport({type:"MV",bid:"b_cube_lu45yv60_mv",valLab:{}}),t&&t.lxReport({type:"MV",bid:"b_cube_b3coenc4_mv",valLab:{}})},attached:function(){var t=this;console.log("direct-lottery-banner"),this.host=(0,a.getHost)(this.getEnv());var e=this.data.lancer;this.listen=this.nextBtnClick.bind(this),this.getUserInfoAndChanes(),this.debounceHandleLottery=(0,n.debounce)(this.handleGoLottery,450,!0),e.event.on("game:nextBtnClick",this.listen),i.event.on("login",(function(){t.getUserInfoAndChanes()}))},detached:function(){clearTimeout(this.timer),this.timer=null,this.data.lancer.event.off("game:nextBtnClick",this.listen)},methods:{handleGoLottery:function(){var n=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("come handle go lottery"),!n.data.isButtonDisabled){t.next=3;break}return t.abrupt("return");case 3:if(n.data.isButtonDisabled=!0,t.prev=4,n.getUserInfoByGlobal(),n.token){t.next=15;break}return console.log("未登录，先唤起登录再打开抽奖弹窗"),t.next=10,n.getLogin();case 10:a=t.sent,a.token?n.goLottery():r.showToast({title:"登录失败，请稍后重试",icon:"none"}),t.next=16;break;case 15:n.goLottery();case 16:t.next=21;break;case 18:t.prev=18,t.t0=t.catch(4),console.error("唤起九宫格弹窗失败",t.t0);case 21:return t.prev=21,n.data.isButtonDisabled=!1,t.finish(21);case 24:case"end":return t.stop()}}),e,null,[[4,18,21,24]])})))()},goLottery:function(){this.data.lancer.event.emit("lotteryPop");var t=this.properties.lancer;t&&t.lxReport({type:"MC",bid:"b_cube_b3coenc4_mc",valLab:{}})},goPrize:function(){try{var t=this,e=getApp();!!(e&&e.globalData&&e.globalData.token)?r.navigateTo({url:t.data.prizeUrl}):e.accountSDK.login({waitBack:!0}).then((function(){r.navigateTo({url:t.data.prizeUrl})})).catch((function(){r.showToast({title:"登录失败，请稍后重试",icon:"none"})}));var n=this.data.lancer;n&&n.lxReport({type:"MC",bid:"b_cube_lu45yv60_mc",valLab:{},tag:!0,ctx:t})}catch(t){r.showToast({title:"路由错误".concat(self.data.prizeUrl),icon:"none",duration:2e3})}},updateTextParts:function(t){var e=t.split("#num#");e.length>1&&this.setData({drawTextLeft:e[0],drawTextRight:e[1]})},nextBtnClick:function(t){t.id===this.data.secretId&&this.dataInit()},getLogin:function(){var t=this;return new Promise((function(e){i.accountSDK?i.accountSDK.login({forceLogin:!0}).then((function(){var n=i.globalData,a=n.userId,r=n.token;e({userId:a,token:r}),t.data.lancer.event.emit("LOGIN"),console.log("登录成功了")})).catch((function(){e({userId:-1,token:""})})):e({userId:-1,token:""})}))},getUserInfoByGlobal:function(){var t=i.globalData,e=t.userId,n=t.token;this.userId=e,this.token=n},getUserInfoAndChanes:function(){var n=arguments,a=this;return e(t().mark((function e(){var r,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n.length>0&&void 0!==n[0]&&n[0])){t.next=11;break}return t.next=4,a.getLogin();case 4:r=t.sent,i=r.userId,o=r.token,a.userId=i,a.token=o,t.next=12;break;case 11:a.getUserInfoByGlobal();case 12:a.dataInit();case 13:case"end":return t.stop()}}),e)})))()},getData:function(){var t=this;return new Promise((function(e,n){t.openId?t.requestSecret(e,n):i.getOpenId&&i.getOpenId().then((function(a){t.openId=a,t.requestSecret(e,n)}))}))},dataInit:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.token){t.next=2;break}return t.abrupt("return");case 2:if(n.userId){t.next=6;break}return t.next=5,n.getUserInfoAndChanes(!0);case 5:return t.abrupt("return");case 6:n.getData().then((function(t){if(0===t.code&&t.data){var e=t.data.drawLimitCount||t.data.extraCount||0,a=t.data.extraCountCanGain||0;n.setData({drawLimitCount:e,extraCountCanGain:a,fixedCount:t.data.fixedCount||0,drawLotteryLimitType:t.data.drawLotteryLimitType}),n.startRefresh()}else{var r,i;null==t||null===(r=t.data)||void 0===r||r.extraCountCanGain,i=1008===t.code?"99+":0,n.setData({drawLimitCount:i})}}),(function(){n.setData({drawLimitCount:0})}));case 7:case"end":return t.stop()}}),e)})))()},requestSecret:function(t,e){var n="".concat(this.host||(0,a.getHost)("prod"),"/topcube/api/toc/drawLottery/drawLotterySurplus");r.request({data:{drawLotterySecret:this.data.secretId,sourceType:"MEI_TUAN",userId:this.userId,ecube_sid:this.token,mini_program_token:this.token,openId:this.openId},url:n,success:function(n){n&&n.data?t(n.data):e(n)},fail:function(t){e(t)}})},startRefresh:function(){var t=this;clearTimeout(this.timer),this.timer=setTimeout((function(){t.dataInit()}),3e3)},getEnv:function(){try{var t,e=this.data.lancer.pageInfo.pageId,n=void 0===e?"":e;"preview"===o.env.renderType?t="local":n.indexOf("test")>=0?t="test":n.indexOf("staging")>=0&&(t="staging"),this.env=t||"prod"}catch(t){this.env="prod"}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-lottery-banner/index.js'});require("lancer-async/components/mtpt-lottery-banner/index.js");$gwx14_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_49 || [];
function gz$gwx14_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loaded']])
Z([3,'true'])
Z([3,'lottery-pop-window-container'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'loaded']],[[7],[3,'display']]]])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'z-index:'],[[7],[3,'zindex']]],[1,';']]])
Z([a,[3,'pop-window-content '],[[4],[[5],[[2,'?:'],[[7],[3,'scroll']],[1,'pop-window-content-scroll'],[1,'']]]]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'showOrder']],[1,2]],[[2,'!=='],[[7],[3,'showOrder']],[1,3]]])
Z([a,[3,'lottery-guide-container '],[[7],[3,'firstAnimationLeaveClass']]])
Z([[2,'+'],[[2,'+'],[1,'margin-top:'],[[7],[3,'totalHeight']]],[1,'rpx']])
Z([3,'handleLeaveGuide'])
Z([a,[3,'leave-guide-btn '],[[7],[3,'firstAnimationClass']]])
Z([3,'heightFix'])
Z([[7],[3,'leaveGuideImageBtnImg']])
Z([a,[3,'margin-bottom: '],[[7],[3,'leaveGuideBtnMb']],[3,'rpx;']])
Z([[7],[3,'count']])
Z([[7],[3,'guideImageDuration']])
Z([[7],[3,'guideImageHeight']])
Z([3,'1'])
Z([[7],[3,'playState']])
Z([[7],[3,'guideImage']])
Z([[7],[3,'guideImageWidth']])
Z([[2,'==='],[[7],[3,'showOrder']],[1,2]])
Z([[7],[3,'closeLotteryTimer']])
Z([[7],[3,'contentAnimationClass']])
Z([[7],[3,'couponLeaveAnimationClass']])
Z([[7],[3,'couponView']])
Z([[7],[3,'descMaxWidth']])
Z([a,[[7],[3,'errorImg']],z[4][1]])
Z([[7],[3,'errorImgTip']])
Z([[7],[3,'failImg']])
Z([[7],[3,'imageSetting']])
Z([[7],[3,'lancer']])
Z([[7],[3,'limitTimer']])
Z([[7],[3,'lotteryID']])
Z([[7],[3,'newCouponUIType']])
Z([[7],[3,'noChance']])
Z([[7],[3,'noChanceUrl']])
Z([[7],[3,'prizeDescFontColor']])
Z([[7],[3,'prizeDescFontSize']])
Z([[7],[3,'prizeNameFontColor']])
Z([[7],[3,'prizeNameFontSize']])
Z([[7],[3,'shouCounponList']])
Z([[7],[3,'showModel']])
Z([[7],[3,'successImg']])
Z([[7],[3,'successImgType']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_49=true;
var x=['./lancer-async/components/mtpt-lottery-pop-window/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_49_1()
var c9Q=_v()
_(r,c9Q)
if(_oz(z,0,e,s,gg)){c9Q.wxVkey=1
var o0Q=_mz(z,'view',['catchtouchmove',1,'class',1,'hidden',2,'style',3],[],e,s,gg)
var lAR=_n('view')
_rz(z,lAR,'class',5,e,s,gg)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,6,e,s,gg)){aBR.wxVkey=1
var eDR=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var bER=_mz(z,'image',['bindtap',9,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(eDR,bER)
var oFR=_mz(z,'fps-animation',['count',14,'duration',1,'height',2,'infinite',3,'playState',4,'url',5,'width',6],[],e,s,gg)
_(eDR,oFR)
_(aBR,eDR)
}
var tCR=_v()
_(lAR,tCR)
if(_oz(z,21,e,s,gg)){tCR.wxVkey=1
var xGR=_n('slot')
_(tCR,xGR)
}
var oHR=_mz(z,'direct-lottery',['closeTime',22,'contentAnimationClass',1,'couponLeaveAnimationClass',2,'couponView',3,'descMaxWidth',4,'errorImg',5,'errorImgTip',6,'failImg',7,'imageSetting',8,'lancer',9,'limitTimer',10,'lotteryID',11,'newCouponUIType',12,'noChance',13,'noChanceUrl',14,'prizeDescFontColor',15,'prizeDescFontSize',16,'prizeNameFontColor',17,'prizeNameFontSize',18,'shouCounponList',19,'showModel',20,'successImg',21,'successImgType',22],[],e,s,gg)
_(lAR,oHR)
aBR.wxXCkey=1
aBR.wxXCkey=3
tCR.wxXCkey=1
_(o0Q,lAR)
_(c9Q,o0Q)
}
c9Q.wxXCkey=1
c9Q.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-lottery-pop-window/index.wxml'] = [$gwx14_XC_49, './lancer-async/components/mtpt-lottery-pop-window/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-lottery-pop-window/index.wxml'] = $gwx14_XC_49( './lancer-async/components/mtpt-lottery-pop-window/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-lottery-pop-window/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-lottery-pop-window/index.js";define("lancer-async/components/mtpt-lottery-pop-window/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("./utils/index.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{leaveGuideImageBtnImg:{type:String,value:"https://p0.meituan.net/travelcube/78972424ff69e94e967310eeffe5cfa111600.png@168w_80q"},guideImage:{type:String,value:"https://p0.meituan.net/ruler/5381155d15fce31df9f6f41bdb08850d1962981.png"},guideImageWidth:{type:Number,value:750},guideImageHeight:{type:Number,value:380},count:{type:Number,value:72},guideImageDuration:{type:Number,value:3},closeLotteryTimer:{type:Number,value:3},leaveTime:{type:Number,value:2},name:{type:String,value:"0"},height:{type:Object,optionalTypes:[null,Object],value:{per:!1,val:500}},zindex:{type:Number,value:0},newCouponUIType:{type:Boolean,value:!1},limitTimer:{type:Number,value:10},scroll:{type:Boolean,value:!1},auto:{type:Boolean,value:!1},openFrequency:{type:String,value:"unlimited"},openTimes:{type:Number,value:0},offsety:{type:Object,value:{per:!1,val:0}},width:{type:Number,value:670},compUuid:String,lancer:Object,lotteryID:{type:String,value:""},successImg:{type:String,value:""},successImgType:{type:String,value:""},prizeNameFontSize:{type:String,value:""},prizeNameFontColor:{type:String,value:""},prizeDescFontSize:{type:String,value:""},prizeDescFontColor:{type:String,value:""},failImg:{type:String,value:""},noChance:{type:String,value:""},showModel:{type:String,value:""},noChanceUrl:{type:String,value:""},imageSetting:{type:Object,value:function(){return{index:0,height:"",offsetX:"",offsetY:""}}},shouCounponList:{type:Boolean,value:!1},couponView:{type:Object,value:function(){return{modalImage:"",modalBgColor:""}}},descMaxWidth:{type:Number,value:65},leaveLotteryBtnImg:{type:String,optionalTypes:[null,String],value:""},lotteySingleLastTime:{type:Number,value:150},lotteryAllLastTime:{type:Number,value:2e3},errorImgTip:{type:String,value:""},errorImg:{type:String,value:""}},data:{modalAnimationClass:"",contentAnimationClass:"",couponLeaveAnimationClass:"",firstAnimationClass:"hidden",firstAnimationLeaveClass:"",display:!1,loaded:!1,marginLeft:0,top:0,showOrder:1,marginTop:20,totalTopHeight:84,totalLotteryTopHeight:208,playState:"",loadingGif:"https://p0.meituan.net/travelcube/f101608a8db2af990acf5ef199c262073777.gif"},attached:function(){var a=this;return t(e().mark((function o(){var i;return e().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return console.log("come to lottery-pop-window,properties",a.properties),a.initStorageName(),a.setScaleRatio(),o.next=5,a.shouldOpenPopup();case 5:if(o.sent&&a.preloadImage(a.properties.guideImage,(function(){0!==a.fixedCnt&&a.autoOpen()})),"unlimited"===a.data.openFrequency)try{n.removeStorageSync(a.pureData.key)}catch(e){}i=a.data.lancer,a.hideListen=a.hide.bind(a),a.openListen=a.open.bind(a),a.openLotteryListen=a.openAndGoLottery.bind(a),a.changeShowOrderListen=a.changeShowOrder.bind(a),a.closeModalByPrizeListen=a.closeModalByPrize.bind(a),i.event.on("closeLotteryPop",a.hideListen),i.event.on("lotteryGuidePop",a.openListen),i.event.on("lotteryPop",a.openLotteryListen),i.event.on("changeShowOrder",a.changeShowOrderListen),i.event.on("lotteryResultClose",a.closeModalByPrizeListen),i.event.on("lotteryFixedCount",function(){var n=t(e().mark((function t(n){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.fixedCnt=n;case 1:case"end":return e.stop()}}),t)})));return function(e){return n.apply(this,arguments)}}());case 20:case"end":return o.stop()}}),o)})))()},detached:function(){this.clearAllTimers();var e=this.data.lancer;e.event.off("closeLotteryPop",this.hideListen),e.event.off("lotteryGuidePop",this.openListen),e.event.off("lotteryPop",this.openLotteryListen),e.event.off("changeShowOrder",this.changeShowOrderListen),e.event.off("lotteryResultClose",this.closeModalByPrizeListen)},ready:function(){this.getNavBarHeight()},methods:{preloadImage:function(e,t){n.getImageInfo({src:e,success:function(e){console.log("Image preloaded:",e),t()},fail:function(e){console.error("Failed to preload image:",e)}})},getNavBarHeight:function(){var e=this;n.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.windowWidth,n=t.system||"",o=t.statusBarHeight;void 0===o&&(o=20);var i=n.includes("iOS"),r=i?44:48,s=o+r,l=Number(e.data.marginTop),u=750*s/a,p=e.data.scaleRatio||1;e.setData({totalHeight:u+l,totalLotteryTopHeight:(u+l+124)*p})}})},setScaleRatio:function(){var e=this;n.getSystemInfo({success:function(t){var a=t.windowHeight/t.windowWidth/(1624/750);e.setData({scaleRatio:a,leaveGuideBtnMb:320*a})}})},initStorageName:function(){this.pureData={key:""};var e=getApp(),t=(e&&e.globalData||{}).userId,a=this.data.lancer,n=(a&&a.pageInfo||{}).pageId,o=t?"".concat("mtpt_lottery_pop-window_openLimit","_").concat(n,"_").concat(t):"".concat("mtpt_lottery_pop-window_openLimit","_").concat(n);this.pureData.key=o},shouldOpenPopup:function(){var n=arguments,o=this;return t(e().mark((function t(){var i,r,s,l,u,p,c,d,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.length>0&&void 0!==n[0]&&n[0],r=o.pureData.key,s=(0,a.dateFormat)("YYYYMMDD"),e.next=5,a.storage.getItem(r);case 5:if(l=e.sent,console.log("🚀 ~ shouldOpenPopup ~ storage key:",r),console.log("🚀 ~ shouldOpenPopup ~ storage value:",l),u=l?JSON.parse(l):{openTimes:0},p=u.date===s,c=+u.openTimes,d=p&&c>=o.data.openTimes,"everyday"!==o.data.openFrequency){e.next=17;break}if(!d&&o.data.openTimes){e.next=15;break}return e.abrupt("return",!1);case 15:return i&&(m={date:s,openTimes:p?c+1:1},a.storage.setItem(r,JSON.stringify(m))),e.abrupt("return",!0);case 17:return e.abrupt("return",!0);case 18:case"end":return e.stop()}}),t)})))()},autoOpen:function(){var a=this;return t(e().mark((function t(){var n,o,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=getApp(),o=n&&n.globalData||{},i=o.token,console.log("AutoOpen triggered, token:",i),i){e.next=6;break}return console.log("No token available, aborting autoOpen."),e.abrupt("return");case 6:if(e.prev=6,!a.data.auto){e.next=12;break}return e.next=10,a.shouldOpenPopup(!0);case 10:e.sent?a.open():a.hide();case 12:e.next=17;break;case 14:e.prev=14,e.t0=e.catch(6),console.error("Error in autoOpen:",e.t0);case 17:case"end":return e.stop()}}),t,null,[[6,14]])})))()},changeShowOrder:function(e){this.setData({showOrder:e}),3===e&&this.data.newCouponUIType&&this.setData({showOrder:e,contentAnimationClass:"new-fade-in",couponLeaveAnimationClass:"",modalAnimationClass:"new-fade-in"})},clearAllTimers:function(){clearTimeout(this.closeModalByPrizeTimer),clearTimeout(this.willGoLotteryTimer),clearTimeout(this.animationTimer),clearTimeout(this.goLotteryTimer),this.removeTimer()},removeTimer:function(){this.flag&&(clearInterval(this.flag),this.flag=null)},open:function(){var e=this;this.setData({display:!0,loaded:!0,playState:"running",firstAnimationClass:"fade-in"});var t=(this.properties||{}).lancer;t&&t.lxReport({type:"MV",bid:"b_6u7mpzuu",valLab:{},tag:!0,ctx:this}),t&&t.lxReport({type:"MV",bid:"b_cube_flvpy01x_mv",valLab:{}}),this.removeTimer(),this.willGoLotteryTimer=setTimeout((function(){e.willGoLottery()}),1e3)},openAndGoLottery:function(e){console.log("open and go lottery"),this.setData({display:!0,loaded:!0,showOrder:2});var t=this.properties.lancer;t.event.emit("showDirectLottery",e),t&&t.lxReport({type:"MV",bid:"b_922n8c2j",valLab:{}})},willGoLottery:function(){var e=this;if(!(this.data.leaveTime<=0)){var t=this.data.leaveTime;this.text=t,this.setData({text:this.text}),this.removeTimer(),this.flag=setInterval((function(){if(--t,e.text=t,e.setData({text:e.text}),t<=0){e.setData({firstAnimationLeaveClass:"fade-out-quick"}),e.goLotteryTimer=setTimeout((function(){e.setData({showOrder:2,firstAnimationClass:"hidden",firstAnimationLeaveClass:""})}),150);var a=e.properties.lancer;a.event.emit("showDirectLottery"),a&&a.lxReport({type:"MV",bid:"b_922n8c2j",valLab:{}}),e.removeTimer()}}),1e3)}},hide:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.setData({display:!1,contentAnimationClass:"",couponLeaveAnimationClass:"",modalAnimationClass:""}),this.clearAllTimers(),e){var t=this.properties||{},a=t.lancer;a&&a.lxReport({type:"MC",bid:"b_cube_flvpy01x_mc",valLab:{}})}},handleLeaveGuide:function(){this.hide(!0)},stopTouch:function(){return!1},closeModalByPrize:function(e){var t=this,a=(e||{}).status,n=2;if(console.log("closeModalByPrize",this.data.newCouponUIType,a),!0!==this.data.newCouponUIType)0!==a?(this.setData({couponLeaveAnimationClass:"fade-out",contentAnimationClass:"scale-down",modalAnimationClass:"fade-out"}),this.closeModalByPrizeTimer=setTimeout((function(){t.hide()}),900)):this.setData({display:!1,contentAnimationClass:"",couponLeaveAnimationClass:"",modalAnimationClass:""});else{if(this.setData({contentAnimationClass:"new-scale-down",couponLeaveAnimationClass:"",modalAnimationClass:"new-fade-out"},(function(){a===n&&t.setData({modalAnimationClass:""})})),a===n)return;this.closeModalByPrizeTimer=setTimeout((function(){t.hide()}),500)}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-lottery-pop-window/index.js'});require("lancer-async/components/mtpt-lottery-pop-window/index.js");$gwx14_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_50 || [];
function gz$gwx14_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'couponData']])
Z([3,'card'])
Z([a,[3,'background: url('],[[7],[3,'background']],[3,')']])
Z([[6],[[7],[3,'couponData']],[3,'endTimeStr']])
Z([3,'jump'])
Z([3,'card-image__wrap'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponData']],[3,'couponStatus']],[[6],[[7],[3,'enumStatus']],[3,'noUse']]],[[6],[[7],[3,'buttonImgConfig']],[3,'toUse']]])
Z([3,'card-image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'buttonImgConfig']],[3,'toUse']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponData']],[3,'couponStatus']],[[6],[[7],[3,'enumStatus']],[3,'use']]],[[6],[[7],[3,'buttonImgConfig']],[3,'used']]])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'buttonImgConfig']],[3,'used']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponData']],[3,'couponStatus']],[[6],[[7],[3,'enumStatus']],[3,'expire']]],[[6],[[7],[3,'buttonImgConfig']],[3,'expired']]])
Z(z[7])
Z(z[8])
Z([[6],[[7],[3,'buttonImgConfig']],[3,'expired']])
Z([[7],[3,'showDefaultPrize']])
Z(z[1])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([[6],[[7],[3,'defaultPrizeData']],[3,'prizeImageUrl']])
Z([3,'card-hdImage-content'])
Z(z[8])
Z(z[8])
Z(z[21])
Z([[6],[[7],[3,'defaultPrizeData']],[3,'prizeDesc']])
Z([3,'defaultJump'])
Z(z[5])
Z(z[9])
Z(z[7])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_50=true;
var x=['./lancer-async/components/mtpt-price-list/components/coupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_50_1()
var cJR=_n('view')
var hKR=_v()
_(cJR,hKR)
if(_oz(z,0,e,s,gg)){hKR.wxVkey=1
var cMR=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,3,e,s,gg)){oNR.wxVkey=1
}
var lOR=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,6,e,s,gg)){aPR.wxVkey=1
var bSR=_mz(z,'image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(aPR,bSR)
}
var tQR=_v()
_(lOR,tQR)
if(_oz(z,10,e,s,gg)){tQR.wxVkey=1
var oTR=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(tQR,oTR)
}
var eRR=_v()
_(lOR,eRR)
if(_oz(z,14,e,s,gg)){eRR.wxVkey=1
var xUR=_mz(z,'image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(eRR,xUR)
}
aPR.wxXCkey=1
aPR.wxXCkey=3
tQR.wxXCkey=1
tQR.wxXCkey=3
eRR.wxXCkey=1
eRR.wxXCkey=3
_(cMR,lOR)
oNR.wxXCkey=1
_(hKR,cMR)
}
var oLR=_v()
_(cJR,oLR)
if(_oz(z,18,e,s,gg)){oLR.wxVkey=1
var oVR=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,21,e,s,gg)){fWR.wxVkey=1
var hYR=_mz(z,'image',['class',22,'mode',1,'momde',2,'src',3],[],e,s,gg)
_(fWR,hYR)
}
var cXR=_v()
_(oVR,cXR)
if(_oz(z,26,e,s,gg)){cXR.wxVkey=1
}
var oZR=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var c1R=_v()
_(oZR,c1R)
if(_oz(z,29,e,s,gg)){c1R.wxVkey=1
var o2R=_mz(z,'image',['class',30,'mode',1,'src',2],[],e,s,gg)
_(c1R,o2R)
}
c1R.wxXCkey=1
c1R.wxXCkey=3
_(oVR,oZR)
fWR.wxXCkey=1
fWR.wxXCkey=3
cXR.wxXCkey=1
_(oLR,oVR)
}
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
oLR.wxXCkey=3
_(r,cJR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-price-list/components/coupon/index.wxml'] = [$gwx14_XC_50, './lancer-async/components/mtpt-price-list/components/coupon/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-price-list/components/coupon/index.wxml'] = $gwx14_XC_50( './lancer-async/components/mtpt-price-list/components/coupon/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-price-list/components/coupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-price-list/components/coupon/index.js";define("lancer-async/components/mtpt-price-list/components/coupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{prizeData:Object,index:Number,background:String,tracking:Function,prizeTitleColor:String,prizeAmountColor:String,buttonImgConfig:{type:Object,value:{toUse:"",expired:"",used:""}}},data:{enumStatus:{noUse:1,use:2,expire:3},MaoyanCouponType:6,MaoyanBusinessType:16,showDefaultPrize:!1,defaultPrizeData:null,couponData:null,maoyanExchangeMark:!1},observers:{prizeData:function(e){this.computeCouponData(e),this.computeMaoyanExchangeMark(e)}},methods:{computeCouponData:function(e){var t=e.prizeType,o=e.prizeId,n=e.sendCouponResultListV2,a=e.prizeCenterResult,i=e.prizeCenterPackResult,r=void 0===i?[]:i,u=null;if("PRIZE_COUPON"===t){if(!(Array.isArray(n)&&n.length&&n&&n[0]))return void this.setData({showDefaultPrize:!0,defaultPrizeData:e});var p=n[0]||{};p.couponValue&&("number"==typeof p.couponValue||"string"==typeof p.couponValue)&&String(p.couponValue)&&(u={couponValue:"number"==typeof p.couponValue?String(this.toFixed(p.couponValue,2)):"",couponUseCondition:p.couponUseCondition||"",couponTitle:p.couponTitle||"",endTimeStr:p.endTime?"有效期至".concat(this.formatDate(new Date(p.endTime),"yyyy年MM月dd日")):"",couponStatus:p.couponStatus,couponJumpUrl:p.couponJumpUrl,prizeId:o})}else if("FREE_ORDER_PRIZE_CENTER_PACK"===t){var s=r[0];s&&2===s.prizeType&&(u={couponValue:s.sendCouponDetail.money||s.materials.money,couponUseCondition:s.sendCouponDetail?"满".concat(s.sendCouponDetail.minConsume,"可用"):"",couponTitle:s.sendCouponDetail.title||s.materials.displayTitle,endTimeStr:s.prizeExpireTime?"有效期至".concat(this.formatDate(new Date(s.prizeExpireTime),"yyyy年MM月dd日")):"",couponStatus:this.data.enumStatus.noUse,couponJumpUrl:s.materials.jumpUrl,prizeId:o})}else if(a){var c=a.sendCouponDetail;c&&("number"==typeof c.money||"string"==typeof c.money)&&String(c.money)&&(u={couponValue:String(this.toFixed(c.money,2)),couponUseCondition:c?"满".concat(c.minConsume,"可用"):"",couponTitle:c&&c.title||"",endTimeStr:a.prizeExpireTime?"有效期至".concat(this.formatDate(new Date(a.prizeExpireTime),"yyyy年MM月dd日")):"",couponStatus:this.data.enumStatus.noUse,couponJumpUrl:e.prizeJumperUrl,prizeId:o})}this.setData({couponData:u})},formatDate:function(e,t){var o=function(e){return e<10?"0".concat(e):"".concat(e)},n=e.getFullYear().toString(),a=o(e.getMonth()+1),i=o(e.getDate()),r=o(e.getHours()),u=o(e.getMinutes()),p=o(e.getSeconds());return t.replace("yyyy",n).replace("MM",a).replace("dd",i).replace("HH",r).replace("mm",u).replace("ss",p)},toFixed:function(e,t){var o=Math.pow(10,t);return Math.round(e*o)/o},computeMaoyanExchangeMark:function(e){var t=e&&e.prizeCenterResult&&e.prizeCenterResult.sendCouponDetail&&e.prizeCenterResult.sendCouponDetail.businessCouponType===this.data.MaoyanCouponType&&e.prizeCenterResult.sendCouponDetail.couponType===this.data.MaoyanBusinessType;this.setData({maoyanExchangeMark:t})},jump:function(){var t=this.data.couponData,o=t.couponStatus,n=t.couponJumpUrl,a=t.prizeId;o===this.data.enumStatus.noUse&&(this.triggerEvent("tracking",{prizeId:a,bid:"b_cube_8he1mp17_mc"}),n&&e.navigateTo({url:n}))},defaultJump:function(){var t=this.properties.prizeData,o=t.prizeId,n=t.prizeJumperUrl;this.triggerEvent("tracking",{prizeId:o,bid:"b_cube_8he1mp17_mc"}),n&&e.navigateTo({url:n})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-price-list/components/coupon/index.js'});require("lancer-async/components/mtpt-price-list/components/coupon/index.js");$gwx14_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_51 || [];
function gz$gwx14_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'component-wrap prize__wrap'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'prizeType']],[1,'PRIZE_COUPON']],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'prizeType']],[1,'PRIZE_CENTER']],[[6],[[7],[3,'item']],[3,'prizeCenterResult']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'prizeCenterResult']],[3,'prizeType']],[1,2]]]])
Z([[7],[3,'backgroundImage']])
Z([3,'tracking'])
Z([[6],[[7],[3,'item']],[3,'buttonImgConfig']])
Z([[7],[3,'index']])
Z([[7],[3,'prizeAmountColor']])
Z([[7],[3,'item']])
Z([[7],[3,'prizeTitleColor']])
Z([[7],[3,'trackingMethod']])
Z([[7],[3,'tipText']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_51=true;
var x=['./lancer-async/components/mtpt-price-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_51_1()
var a4R=_n('view')
_rz(z,a4R,'class',0,e,s,gg)
var e6R=_v()
_(a4R,e6R)
var b7R=function(x9R,o8R,o0R,gg){
var cBS=_v()
_(o0R,cBS)
if(_oz(z,4,x9R,o8R,gg)){cBS.wxVkey=1
var hCS=_v()
_(cBS,hCS)
if(_oz(z,5,x9R,o8R,gg)){hCS.wxVkey=1
var oDS=_mz(z,'coupon',['background',6,'bind:tracking',1,'buttonImgConfig',2,'index',3,'prizeAmountColor',4,'prizeData',5,'prizeTitleColor',6,'tracking',7],[],x9R,o8R,gg)
_(hCS,oDS)
}
hCS.wxXCkey=1
hCS.wxXCkey=3
}
cBS.wxXCkey=1
cBS.wxXCkey=3
return o0R
}
e6R.wxXCkey=4
_2z(z,3,b7R,e,s,gg,e6R,'item','index','')
var t5R=_v()
_(a4R,t5R)
if(_oz(z,14,e,s,gg)){t5R.wxVkey=1
}
t5R.wxXCkey=1
_(r,a4R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-price-list/index.wxml'] = [$gwx14_XC_51, './lancer-async/components/mtpt-price-list/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-price-list/index.wxml'] = $gwx14_XC_51( './lancer-async/components/mtpt-price-list/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-price-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-price-list/index.js";define("lancer-async/components/mtpt-price-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),a=require("../../utils/getHost.js"),n=getApp();Component({properties:{lotteryKey:{type:String,value:""},backgroundImage:{type:String,value:""},prizeTitleColor:{type:String,value:""},prizeAmountColor:{type:String,value:""},buttonConfig:{type:Object,value:{configureMethod:null,toUse:"",expired:"",used:"",prizeArray:[{prizeCategory:null,toUse:"",expired:"",used:""}]}},emptyText:{type:Object,value:{noPrize:"",noLogin:"",abnormal:"",fontSize:"",color:"",fontWeight:null,topSpacing:null}},sortType:{type:String,value:""},val_lab:{type:Array,value:[]},lancer:Object},data:{list:[],userInfo:{},tipText:""},lifetimes:{attached:function(){var e=this,t=(this.data.lancer.pageInfo||{}).pageId;this.env=(0,a.getEnv)(t),this.data.lancer.event.on("getPrizeStatusList",(function(){e.observe&&e.observe.disconnect(),e.init()}))},detached:function(){this.observe&&this.observe.disconnect()},ready:function(){}},methods:{init:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{e.getList()}catch(t){e.updateTipText(e.data.emptyText.abnormal)}case 1:case"end":return t.stop()}}),r)})))()},getList:function(){var e=this;return r(t().mark((function r(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.fetchListData();case 3:i=t.sent,e.processListData(i),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),e.updateTipText(e.data.emptyText.abnormal);case 10:case"end":return t.stop()}}),r,null,[[0,7]])})))()},fetchListData:function(){var e=this;return r(t().mark((function r(){var o,s,u,p,c,l,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=n.globalData,s=o.token,u=o.userId,p=e.data,c=p.lotteryKey,l=p.sortType,d="".concat((0,a.getHost)(e.env),"/topcube/api/toc/drawLottery/getUserPrizeStatusList"),t.abrupt("return",i.apiSDK.request({method:"GET",url:d,data:{drawLotterySecret:c,mini_program_token:s,userId:u,sourceType:"MEI_TUAN",sortType:l}}).catch((function(){return null})));case 4:case"end":return t.stop()}}),r)})))()},getButtonImage:function(e){var t,r=this.data.buttonConfig,i=r.configureMethod,a=r.toUse,n=r.expired,o=r.used,s=r.prizeArray;return"prizeUnified"===i?{toUse:a,expired:n,used:o}:{toUse:(t="PRIZE_CENTER"===e.prizeType?s.find((function(t){var r=t.prizeCategory.split("-")[1];return+e.prizeCenterResult.prizeType==+r})):["PRIZE_COUPON","PRIZE_ENTITY","FREE_ORDER_WITHDRAW"].includes(e.prizeType)||["REDEEM_CODE","PRIZE_CENTER_PACK"].includes(e.prizeType)?s.find((function(t){return t.prizeCategory===e.prizeType})):s.find((function(e){return"other"===e.prizeCategory})))&&t.toUse||s[0].toUse,expired:t&&t.expired||s[0].expired,used:t&&t.used||s[0].used}},processListData:function(t){var r=this,i=this.data.emptyText,a=i.noPrize,n=i.noLogin,o=[],s=i.abnormal;t&&t.data&&0===t.data.code?s=(o=(t.data.data||[]).map((function(t){return e(e({},t),{},{buttonImgConfig:r.getButtonImage(t)})}))).length?"":a:t&&t.data&&1001===t.data.code&&(s=n),this.setData({list:o,tipText:s},(function(){r.resetObserver()}))},resetObserver:function(){var e=this;this.observe&&this.observe.disconnect(),this.observe=this.createIntersectionObserver({observeAll:!0}),this.observe.relativeToViewport({top:0}).observe(".prize",(function(t){if(t.intersectionRatio>0){var r=e.data.list[t.dataset.index].prizeId;e.tracking({detail:{prizeId:r,bid:"b_cube_8he1mp17_mv"}},"mv")}}))},getVallab:function(e){var t={bid:e};return this.val_lab&&this.val_lab.length>0&&this.val_lab.forEach((function(e){t[e.key]=e.val})),t},tracking:function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"mc",i=t.detail,a=i.prizeId,n=i.bid,o=this.data.lancer,s=e({prize_id:a},this.getVallab(n));if("mv"===r){if(!o)return;o.lxReport({type:"MV",bid:n,valLab:s})}else{if(!o)return;o.lxReport({type:"MC",bid:n,valLab:s,tag:!0,ctx:this})}},updateTipText:function(e){this.setData({tipText:e})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-price-list/index.js'});require("lancer-async/components/mtpt-price-list/index.js");$gwx14_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_52 || [];
function gz$gwx14_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'drag-element'])
Z([3,'scaleToFill'])
Z([[7],[3,'backgroundImage']])
Z([a,[3,'width: '],[[7],[3,'size']],[3,'rpx; height: '],[[7],[3,'size']],[3,'rpx;']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_52=true;
var x=['./lancer-async/components/mtpt-share-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_52_1()
var oFS=_mz(z,'image',['class',0,'mode',1,'src',1,'style',2],[],e,s,gg)
_(r,oFS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-share-button/index.wxml'] = [$gwx14_XC_52, './lancer-async/components/mtpt-share-button/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-share-button/index.wxml'] = $gwx14_XC_52( './lancer-async/components/mtpt-share-button/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-share-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-share-button/index.js";define("lancer-async/components/mtpt-share-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{backgroundImage:{type:String,value:"https://p0.meituan.net/travelcube/17c1da22ebd1313c7c78658c7e6a0f1611568.png"},size:{type:Number,value:88},initY:{type:Number,value:252},rightSide:{type:Boolean,value:!0},isTabBar:{type:Boolean,value:!0},zIndex:{type:Number,value:999},movablePadding:{type:Number,value:16},lancer:Object},lifetimes:{attached:function(){var t=this;e.getSystemInfo({success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=e.system||"",r=e.statusBarHeight;void 0===r&&(r=20);var i=a.includes("iOS"),n=i?44:48,s=r+n;t.setData({statusBarHeight:r,navBarHeight:n,totalHeight:s})}});var a=(this.properties||{}).lancer;a&&a.lxReport({type:"MV",bid:"b_18rn2o36",valLab:{button_name:"自定义分享"}})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-share-button/index.js'});require("lancer-async/components/mtpt-share-button/index.js");$gwx14_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_53 || [];
function gz$gwx14_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'image']]]])
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_53=true;
var x=['./lancer-async/components/mtpt-single-scolling-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_53_1()
var aHS=_v()
_(r,aHS)
if(_oz(z,0,e,s,gg)){aHS.wxVkey=1
var tIS=_n('image')
_rz(z,tIS,'src',1,e,s,gg)
_(aHS,tIS)
}
aHS.wxXCkey=1
aHS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-single-scolling-text/index.wxml'] = [$gwx14_XC_53, './lancer-async/components/mtpt-single-scolling-text/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-single-scolling-text/index.wxml'] = $gwx14_XC_53( './lancer-async/components/mtpt-single-scolling-text/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-single-scolling-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-single-scolling-text/index.js";define("lancer-async/components/mtpt-single-scolling-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/getHost.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),i=getApp().Lancer.config;Component({properties:{selected:{type:Boolean,value:!1},background:{type:String},image:{type:String},height:{type:Number,value:50},width:{type:Number,value:600},left:{type:Number,value:0},top:{type:Number,value:10},fontsize:{type:Number,value:26},color:{type:String,value:"#fff"},href:{type:String,value:"#"},content:{type:String,value:"实际内容一行\n实际内容二行\n实际内容三行\n实际内容二行",observer:function(t){console.log("newVal",t);var e=t.replace(/\n/g," ");this.setData({supplement:e})}},direction:{type:String,value:"right-left"},during:{type:Number,value:6},margin:{type:String,value:""},remote:{type:Boolean,value:!1},secret:{type:String,value:""},prizeText:{type:String,value:""},lancer:{type:Object}},data:{visible:!0,animation:null,timer:null,duration:0,textWidth:0,wrapWidth:0},methods:{init:function(){var t=this;this.fetchRemote().then((function(){t.initAnimation()}))},destroyTimer:function(){this.timer&&(clearTimeout(this.timer),this.timer=null)},jump:function(){if(this.data.href){if(0===this.data.href.indexOf("#")){var t=this.data.href.slice(1);i.event.emit("jump2AnchorPoint",{href:t})}if(0===this.data.href.indexOf("http"))return void e.navigateTo({url:"/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(this.data.href))});e.navigateTo({url:this.data.href})}},setupAnimation:function(){this.duration=this.textWidth/this.data.during*10,this.startAnimation()},initAnimation:function(){var t=this;this.isCompareVersion||(this.data.animation=e.createAnimation({duration:this.duration,timingFunction:"linear"})),e.createSelectorQuery().in(this).select(".text").boundingClientRect((function(e){if(e)if(t.textWidth=e.width,0===t.textWidth&&(t.textWidth=t.data.width),t.textWidth&&t.textWidth<t.data.width){var i=Math.ceil(t.data.width/t.textWidth)+1;t.setData({supplement:t.data.supplement.repeat(i)},(function(){t.textWidth=t.textWidth*i,t.setupAnimation()}))}else t.setupAnimation()})).exec()},startAnimation:function(){var t=this;this.destroyTimer();var e="right-left"===this.data.direction?0:-this.textWidth,i=0;if("right-left"===this.data.direction&&(i=-this.textWidth),this.isCompareVersion)this.comp.clearAnimation(".marquee_text"),this.comp.animate(".marquee_text",[{translateX:e},{translateX:i}],this.duration),this.timer=setTimeout((function(){t.comp.clearAnimation(".marquee_text"),t.startAnimation()}),this.duration);else{var n=this.data.animation.translateX(e).step({duration:0});this.setData({animationData:n.export()});var a=this.data.animation.translateX(i).step({duration:this.duration});setTimeout((function(){t.setData({animationData:a.export()})}),100),this.timer=setTimeout((function(){t.startAnimation()}),this.duration)}},fetchRemote:function(){var i=this,n=this.data.content,a=n?n.split("\n"):[],r=this.data.remote&&this.data.secret,s=this.data.prizeText,o="",h=[];return console.log("flag",r,this.data.remote,this.data.secret),new Promise((function(n){r?e.request({url:"".concat((0,t.getHost)(i.env),"/topcube/api/toc/drawLottery/getWinPrizeUserList"),data:{drawLotterySecret:i.data.secret},success:function(t){var e=t.data.data||[];s&&e&&e.length>0?(e.forEach((function(t){h.length<=40&&t.userName&&t.prizeName&&(o=(o=s.replace(/#手机号#/,t.userName)).replace(/#prizeName#/,t.prizeName),h.push(o))})),0===h.length&&(h=h.concat(a)),i.setData({supplement:"".concat(h.join(" ")," ")},(function(){n()}))):n()},fail:function(){n()}}):n()}))}},attached:function(){var i=this,n=(this.data.lancer&&this.data.lancer.pageInfo||{}).pageId;this.env=(0,t.getEnv)(n),this.comp=this;var a=e.getSystemInfoSync().SDKVersion;this.isCompareVersion=function(t,e){t=t.split("."),e=e.split(".");for(var i=Math.max(t.length,e.length);t.length<i;)t.push("0");for(;e.length<i;)e.push("0");for(var n=0;n<i;n++){var a=parseInt(t[n]),r=parseInt(e[n]);if(a>r)return 1;if(a<r)return-1}return 0}(a,"2.9.0")>=0,this.showDirectLotteryListen=this.init.bind(this),this.data.lancer.event.on("showDirectLottery",this.showDirectLotteryListen),this.intersectionObserver=e.createIntersectionObserver(this),this.intersectionObserver.relativeToViewport().observe(".marquee_container",(function(t){t.intersectionRatio>0&&(i.init(),i.intersectionObserver.disconnect())}))},detached:function(){this.destroyTimer(),this.showDirectLotteryListen&&this.data.lancer.event.off("showDirectLottery",this.showDirectLotteryListen)}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-single-scolling-text/index.js'});require("lancer-async/components/mtpt-single-scolling-text/index.js");$gwx14_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_54 || [];
function gz$gwx14_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visable']])
Z([3,' block-multistate-redpacket-container'])
Z([3,'redeem'])
Z([3,' multistate-redpacket-wrap'])
Z([3,'_img'])
Z([3,'widthFix'])
Z([[7],[3,'img']])
Z([3,'height: auto'])
Z([[2,'&&'],[[6],[[7],[3,'countProcess']],[3,'visable']],[[2,'!=='],[[7],[3,'status']],[1,'NOT_START']]])
Z([[2,'<='],[[7],[3,'countPercent']],[1,50]])
Z([3,'countDownOut'])
Z([[7],[3,'countdown']])
Z([[7],[3,'serverTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_54=true;
var x=['./lancer-async/components/multistate-redpacket-big/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_54_1()
var bKS=_v()
_(r,bKS)
if(_oz(z,0,e,s,gg)){bKS.wxVkey=1
var oLS=_n('view')
_rz(z,oLS,'class',1,e,s,gg)
var oNS=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var fOS=_mz(z,'image',['class',4,'mode',1,'src',2,'style',3],[],e,s,gg)
_(oNS,fOS)
_(oLS,oNS)
var xMS=_v()
_(oLS,xMS)
if(_oz(z,8,e,s,gg)){xMS.wxVkey=1
var cPS=_v()
_(xMS,cPS)
if(_oz(z,9,e,s,gg)){cPS.wxVkey=1
}
cPS.wxXCkey=1
}
var hQS=_mz(z,'countdown',['bind:success',10,'countdown',1,'serverTime',2],[],e,s,gg)
_(oLS,hQS)
xMS.wxXCkey=1
_(bKS,oLS)
}
bKS.wxXCkey=1
bKS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/multistate-redpacket-big/index.wxml'] = [$gwx14_XC_54, './lancer-async/components/multistate-redpacket-big/index.wxml'];else __wxAppCode__['lancer-async/components/multistate-redpacket-big/index.wxml'] = $gwx14_XC_54( './lancer-async/components/multistate-redpacket-big/index.wxml' );
	;__wxRoute = "lancer-async/components/multistate-redpacket-big/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/multistate-redpacket-big/index.js";define("lancer-async/components/multistate-redpacket-big/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../utils/utils-redpacket.js"),a=require("../../utils/utils.js"),e=require("../../utils/url-format.js");Component({properties:{playId:String,takeImg:String,notStartImg:String,overImg:String,notStart:String,over:String,takenImg:String,outImg:String,succeed:String,already:String,takenJump:Boolean,url:String,unqualified:String,out:String,failure:String,limitText:String,limitTime:Number,countProcess:Object,display:Boolean,positionIndex:String,countdown:Object,subscription:Object,lancer:Object},data:{img:"",visable:!0,serverTime:0},attached:function(){var t=this;this.fetchRedPacketStatus(!0),(0,a.getServerTime)().then((function(a){t.setData({serverTime:a})}))},methods:{fetchRedPacketStatus:function(){var e=this,i=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.data.playId){var s=this.data.lancer.pageInfo.pageId,n=void 0===s?"":s;(0,t.preRedPacketRequest)(this.data.playId,n).then((function(t){var s,n,o=t.data.data,d=5,r=0,u=0,l=0,c="";if(o&&o.length>0){var p=[];if(o.forEach((function(t){p.push(t.code),t.totalCount=0===t.totalCount?9999999:t.totalCount,t.restCount=0===t.totalCount?9999999:t.restCount,u+=t.totalCount,l+=t.restCount,"NOT_START"===t.code&&0!==t.playWayStartTime&&(!r||t.playWayStartTime<r)&&(r=t.playWayStartTime)})),r){var f=new Date(r);f.setHours(0),f.setMinutes(0),f.setSeconds(0),r=f.getTime()}switch(c=e.getStatus(p)){case"CAN_RECEIVE":d=2,s=e.data.takeImg;break;case"NOT_START":d=1,s=e.data.notStartImg,n=e.data.notStart;break;case"NO_STOCK":n=e.data.out,s=e.data.outImg;break;case"ALREADY_SEND":d=3,n=e.data.already,s=e.data.takenImg;break;case"NOT_PASS_USER_RULE":n=e.data.unqualified,s=e.data.takeImg;break;case"ALREADY_END":n=e.data.over,s=e.data.overImg;break;default:n=e.data.out,s=e.data.outImg}}else d=4,c="NO_STOCK",n=e.data.out,s=e.data.outImg;var h=e.data.display&&("NOT_START"===c&&e.data.serverTime<r||"ALREADY_END"===c);if(e.setData({visable:!h,img:s,popText:n,status:c,startTime:r,countPercent:Math.round(100*(1-l/u))}),i){e.moduleReport("MV",{area_title:"领券模块",play_type_id:e.data.playId,status:d},"b_5yncfz3s");var m=(0,a.getPageOptions)().src,g=void 0===m?-999:m;e.moduleReport("MV",{source:g,area_title:"抢劵模块",index:e.data.positionIndex,play_type_id:e.data.playId,status:d,is_subscribe:0},"b_aaibaxfp")}})).catch((function(t){console.error(t),e.setData({status:"CAN_RECEIVE"})}))}else this.setData({img:this.data.overImg,popText:this.data.out,status:"NO_STOCK"})},getStatus:function(t){return-1!==t.indexOf("CAN_RECEIVE")?"CAN_RECEIVE":-1!==t.indexOf("ALREADY_SEND")?"ALREADY_SEND":-1!==t.indexOf("NOT_START")?"NOT_START":-1!==t.indexOf("NO_STOCK")?"NO_STOCK":-1!==t.indexOf("ALREADY_END")?"ALREADY_END":-1!==t.indexOf("NOT_PASS_USER_RULE")?"NOT_PASS_USER_RULE":void 0},redeem:function(){var e=this;if("MAX_LIMIT"!==this.data.status)if("ALREADY_SEND"!==this.data.status){if("CAN_RECEIVE"!==this.data.status&&this.data.popText)this.infopop(this.data.popText);else if(!this.limitTimer){this.limitTimer=setTimeout((function(){this.limitTimer&&(clearTimeout(this.limitTimer),this.limitTimer=null)}),this.data.limitTime),a.wx.showLoading({title:"加载中"}),this.moduleReport("MC",{id:this.data.playId,status:this.data.status},"b_c0eikpmh");var i=this.data.lancer.pageInfo.pageId,s=void 0===i?"":i;(0,t.redeemRedpacket)(this.data.playId,s).then((function(t){a.wx.hideLoading();var i,s=t.code,n=t.data||[],o=5,d=e.data,r=d.failure,u=d.limitText,l=d.succeed,c=d.unqualified,p=d.out,f=d.already;if(0===s)o=1,i=l,e.setData({status:"ALREADY_SEND"});else if(2003===s){var h=[];i=r,n.forEach((function(t){[2005,2006,2009,2010,2023].includes(t.code)&&h.push(t.code)})),h.indexOf(2010)>-1&&(i=c),(h.indexOf(2006)>-1||h.indexOf(2009)>-1)&&(i=p,o=4),h.indexOf(2005)>-1&&(o=3,i=f),h.indexOf(2023)>-1&&(i="领取失败，先绑定手机号再来领取吧")}else i=[2001,1003,2002].includes(s)?t.msg:[403,8e3].includes(s)?u:r;e.infopop(i),e.fetchRedPacketStatus(),e.moduleReport("MC",{area_title:"领券模块",play_type_id:e.data.playId,status:o},"b_adii5i8p");var m=(0,a.getPageOptions)().src,g=void 0===m?-999:m;e.moduleReport("MC",{source:g,area_title:"抢劵模块",index:e.data.positionIndex,play_type_id:e.data.playId,status:o,is_subscribe:0},"b_fi1kgw6n")}))}}else!0===this.data.takenJump&&this.data.url?this.linkJump(this.data.url):this.infopop(this.data.already);else this.infopop(this.data.limitText)},linkJump:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",i="";if(0===t.indexOf("/"))i=t;else if(0===t.indexOf("knbwxmini://")){var s=(0,e.qparams)(t),n=s.path;i=decodeURIComponent(n||"/pt-skyline/coupons/coupons")}else i="/pt-skyline/coupons/coupons";a.wx.navigateTo({url:i})},infopop:function(t){t&&a.wx.showToast({title:t,icon:"none"})},countDownOut:function(){this.fetchRedPacketStatus(),this.downgradeRefresh()},downgradeRefresh:function(){var t=this;setTimeout((function(){"NOT_START"===t.data.status&&t.fetchRedPacketStatus()}),3e3)},moduleReport:function(t,e,i,s,n){var o=this.data.lancer.getPageInfo().cid,d=this.data.lancer.getPageInfo().category;(0,a.lxReport)({type:t,cid:o,category:d,bid:i,valLab:e,tag:s,ctx:n})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/multistate-redpacket-big/index.js'});require("lancer-async/components/multistate-redpacket-big/index.js");$gwx14_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_55 || [];
function gz$gwx14_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLeftBtn']])
Z([[7],[3,'fixed']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_55=true;
var x=['./lancer-async/components/navigation-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_55_1()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
}
var oTS=_v()
_(r,oTS)
if(_oz(z,1,e,s,gg)){oTS.wxVkey=1
}
cSS.wxXCkey=1
oTS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/navigation-bar/index.wxml'] = [$gwx14_XC_55, './lancer-async/components/navigation-bar/index.wxml'];else __wxAppCode__['lancer-async/components/navigation-bar/index.wxml'] = $gwx14_XC_55( './lancer-async/components/navigation-bar/index.wxml' );
	;__wxRoute = "lancer-async/components/navigation-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/navigation-bar/index.js";define("lancer-async/components/navigation-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{title:String,fixed:Boolean,zIndex:Number,fontWeight:Number,bgColor:String,bgGradientColor:String,titleColor:String,titleSize:Number,showLeftBtn:Boolean,leftBtnColor:String,leftBtnPath:String,lancer:Object},data:{marginRight:0,statusBarHeight:20,navBarHeight:44,totalHeight:64},attached:function(){var e=this,a=this.data.lancer,i=this.properties,n=i.bgColor,r=i.bgGradientColor,o=r?"linear-gradient(".concat(r,")"):n;this.setData({barBgColor:o}),a.event.on("navigation-bar:update_title",(function(t){e.setData({title:t})})),t.getSystemInfo({success:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=t.system||"",n=t.statusBarHeight;void 0===n&&(n=20);var r=i.includes("iOS"),o=r?44:48,s=n+o;e.setData({statusBarHeight:n,navBarHeight:o,totalHeight:s},(function(){a.event.emit("navigation-bar:update_height",s)}))}})},detached:function(){var t=this;this.data.lancer.event.off("navigation-bar:update_title",(function(e){t.setData({title:e})}))},methods:{goBack:function(){getCurrentPages().length>1?t.navigateBack():t.reLaunch({url:this.data.leftBtnPath})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/navigation-bar/index.js'});require("lancer-async/components/navigation-bar/index.js");$gwx14_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_56 || [];
function gz$gwx14_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tapEvent'])
Z([3,'section'])
Z([[7],[3,'isLancerId']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_56=true;
var x=['./lancer-async/components/navigation-section/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_56_1()
var aVS=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tWS=_v()
_(aVS,tWS)
if(_oz(z,2,e,s,gg)){tWS.wxVkey=1
}
tWS.wxXCkey=1
_(r,aVS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/navigation-section/index.wxml'] = [$gwx14_XC_56, './lancer-async/components/navigation-section/index.wxml'];else __wxAppCode__['lancer-async/components/navigation-section/index.wxml'] = $gwx14_XC_56( './lancer-async/components/navigation-section/index.wxml' );
	;__wxRoute = "lancer-async/components/navigation-section/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/navigation-section/index.js";define("lancer-async/components/navigation-section/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{path:{type:String,value:""},name:{type:String,value:""},status:{type:String,value:""}},data:{isLancerId:!1},ready:function(){isNaN(this.data.path)||this.setData({isLancerId:!0})},methods:{tapEvent:function(){var a=this.data,e=a.isLancerId,i=a.path;e?t.navigateTo({url:"/lancer/index?scene=".concat(i)}):t.navigateTo({url:i,fail:function(){t.switchTab({url:i})}})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/navigation-section/index.js'});require("lancer-async/components/navigation-section/index.js");$gwx14_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_57 || [];
function gz$gwx14_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasDrawn']]],[[2,'!'],[[7],[3,'privateMode']]]])
Z([3,'closeLottery'])
Z([3,'leave-lottery-btn'])
Z([3,'heightFix'])
Z([3,'https://p1.meituan.net/travelcube/bb6407612b60f3a190667d9b76c0a6b01177.png'])
Z([[2,'&&'],[[7],[3,'hasDrawn']],[[2,'!'],[[7],[3,'privateMode']]]])
Z([3,'goLotteryResult'])
Z([3,'leave-lottery-btn fade-in-quick'])
Z(z[3])
Z([[7],[3,'leaveLotteryBtnImg']])
Z([3,'_div turntable-container'])
Z([3,'_img container-bg-img'])
Z([3,'widthFix'])
Z([[7],[3,'bgImg']])
Z([3,'_img turntable-bg'])
Z(z[12])
Z([[7],[3,'turnTableImg']])
Z([[2,'+'],[[2,'+'],[1,'transform: rotate('],[[7],[3,'rotateDeg']]],[1,'deg);']])
Z([3,'_a turntable-star'])
Z([[2,'!'],[[7],[3,'privateMode']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasDrawn']]],[[2,'!'],[[7],[3,'isAutoDraw']]]])
Z([[2,'?:'],[[7],[3,'isAutoDraw']],[1,''],[1,'turn']])
Z([3,'_img'])
Z([[7],[3,'pointImg']])
Z([[2,'?:'],[[7],[3,'coverShow']],[[2,'+'],[1,'background-color:'],[[7],[3,'coverColor']]],[1,'']])
Z(z[22])
Z([[7],[3,'disabledPointImg']])
Z(z[24])
Z([[2,'&&'],[[2,'>'],[[7],[3,'drawLimitCount']],[1,0]],[[2,'!'],[[7],[3,'hasDrawn']]]])
Z([3,'handlePrivateModeLottery'])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[7],[3,'hasDrawn']])
Z(z[22])
Z(z[26])
Z(z[24])
Z(z[22])
Z([[7],[3,'finalPointImg']])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_57=true;
var x=['./lancer-async/components/nine-box-lottery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_57_1()
var bYS=_v()
_(r,bYS)
if(_oz(z,0,e,s,gg)){bYS.wxVkey=1
var x1S=_mz(z,'image',['bindtap',1,'class',1,'mode',2,'src',3],[],e,s,gg)
_(bYS,x1S)
}
var oZS=_v()
_(r,oZS)
if(_oz(z,5,e,s,gg)){oZS.wxVkey=1
var o2S=_mz(z,'image',['bindtap',6,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oZS,o2S)
}
var f3S=_n('view')
_rz(z,f3S,'class',10,e,s,gg)
var c4S=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(f3S,c4S)
var h5S=_mz(z,'image',['class',14,'mode',1,'src',2,'style',3],[],e,s,gg)
_(f3S,h5S)
var o6S=_n('view')
_rz(z,o6S,'class',18,e,s,gg)
var c7S=_v()
_(o6S,c7S)
if(_oz(z,19,e,s,gg)){c7S.wxVkey=1
var o8S=_v()
_(c7S,o8S)
if(_oz(z,20,e,s,gg)){o8S.wxVkey=1
var l9S=_mz(z,'image',['bind:tap',21,'class',1,'src',2,'style',3],[],e,s,gg)
_(o8S,l9S)
}
else{o8S.wxVkey=2
var a0S=_mz(z,'image',['class',25,'src',1,'style',2],[],e,s,gg)
_(o8S,a0S)
}
o8S.wxXCkey=1
o8S.wxXCkey=3
o8S.wxXCkey=3
}
else{c7S.wxVkey=2
var tAT=_v()
_(c7S,tAT)
if(_oz(z,28,e,s,gg)){tAT.wxVkey=1
var eBT=_mz(z,'image',['bind:tap',29,'class',1,'src',2,'style',3],[],e,s,gg)
_(tAT,eBT)
}
else if(_oz(z,33,e,s,gg)){tAT.wxVkey=2
var bCT=_mz(z,'image',['class',34,'src',1,'style',2],[],e,s,gg)
_(tAT,bCT)
}
else{tAT.wxVkey=3
var oDT=_mz(z,'image',['class',37,'src',1,'style',2],[],e,s,gg)
_(tAT,oDT)
}
tAT.wxXCkey=1
tAT.wxXCkey=3
tAT.wxXCkey=3
tAT.wxXCkey=3
}
c7S.wxXCkey=1
c7S.wxXCkey=3
c7S.wxXCkey=3
_(f3S,o6S)
_(r,f3S)
bYS.wxXCkey=1
bYS.wxXCkey=3
oZS.wxXCkey=1
oZS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/nine-box-lottery/index.wxml'] = [$gwx14_XC_57, './lancer-async/components/nine-box-lottery/index.wxml'];else __wxAppCode__['lancer-async/components/nine-box-lottery/index.wxml'] = $gwx14_XC_57( './lancer-async/components/nine-box-lottery/index.wxml' );
	;__wxRoute = "lancer-async/components/nine-box-lottery/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/nine-box-lottery/index.js";define("lancer-async/components/nine-box-lottery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/getHost.js"),i=require("../../utils/login-status.js"),a=require("../../utils/utils.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{containPadding:{type:Object,value:{top:10,right:10,bottom:10,left:10}},lotteryEvent:String,tmplIdsArr:Array,bizType:String,scenesType:String,bgImg:{type:String},turnTableImg:{type:String},pointImg:{type:String},disabledPointImg:{type:String,value:"https://p1.meituan.net/travelcube/62e0705941e2ce7c14f744c4e1972c9445450.png"},privateMode:Boolean,finalPointImg:String,coverColor:{type:String,value:"#f0f0f0"},lancer:Object,lotteryID:{type:String,value:""},imageSetting:{type:Object,value:function(){return{index:0,height:"",offsetX:"",offsetY:""}}},descMaxWidth:{type:Number,value:65},prizeNames:{type:String,value:""},leaveLotteryBtnImg:{type:String,value:""},lotteySingleLastTime:{type:Number,value:150},lotteryAllLastTime:{type:Number,value:2e3}},data:{rotateDeg:0,coverShow:!1,isAutoDraw:!0,hasDrawn:!1,boxArray:[{location:0,prizeid:""},{location:1,prizeid:""},{location:2,prizeid:""},{location:7,prizeid:""},{location:3,prizeid:""},{location:6,prizeid:""},{location:5,prizeid:""},{location:4,prizeid:""}],context:{},drawLimitCount:1,openTimes:1},attached:function(){var t=this;console.log("come to nine-box-lottery");var e=this.data.privateMode,i=getApp();this.data.prizeNames&&this.handlePrize(this.data.prizeNames);var a=this.data.lancer,n=(a.pageInfo||{}).pageId;this.env=(0,r.getEnv)(n),this.showDirectLotteryListen=this.directLotteryHandle.bind(this),this.handleLotteryRequst=this.requestBack.bind(this),this.handleLotteryResultClose=this.close.bind(this),this.updateDrawStatus=this.updateDrawTimes.bind(this),this.updateShareStatus=this.updateShareTimes.bind(this),this.logoutListen=this.logoutInit.bind(this),this.data.lancer.event.on("showDirectLottery",this.showDirectLotteryListen),this.data.lancer.event.on("lotteryRequest",this.handleLotteryRequst),this.data.lancer.event.on("lotteryResultClose",this.handleLotteryResultClose),a.event.on("updateDrawStatus",this.updateDrawStatus),a.event.on("shareAddLotteryTask",this.updateShareStatus),i.event.on("logout",this.logoutListen),e&&(this.lotteryAgainListen=this.turn.bind(this),a.event.on("lotteryAgainFromPrivateMode",this.lotteryAgainListen),i.accountSDK.silentLogin().then((function(){t.fetchAndUpdateLotteryTimes()})),this.initStorageName())},detached:function(){var t=this.data,e=t.privateMode,r=t.lancer,i=getApp();r.event.off("showDirectLottery",this.showDirectLotteryListen),r.event.off("lotteryRequest",this.handleLotteryRequst),r.event.off("lotteryResultClose",this.handleLotteryResultClose),r.event.off("updateDrawStatus",this.updateDrawStatus),i.event.off("logout",this.logoutListen),e&&r.event.off("lotteryAgainFromPrivateMode",this.lotteryAgainListen),clearTimeout(this.turnTimer),clearTimeout(this.lotteryAllTimer)},observers:{prizeNames:function(t){this.handlePrize(t)}},methods:{initStorageName:function(){this.pureData={key:""};var t=getApp(),e=(t&&t.globalData||{}).userId,r=this.data.lancer,i=(r&&r.pageInfo||{}).pageId,a=e?"".concat("mtpt_subscribe_openLimit","_").concat(i,"_").concat(e):"".concat("mtpt_subscribe_openLimit","_").concat(i);this.pureData.key=a},fetchAndUpdateLotteryTimes:function(){var r=this;return e(t().mark((function e(){var a,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if((0,i.isLogin)()){t.next=3;break}return t.abrupt("return");case 3:return t.next=5,r.requestSecret();case 5:a=t.sent,n=a.data||{},o=n.drawLimitCount,r.setData({drawLimitCount:o});case 8:case"end":return t.stop()}}),e)})))()},requestSecret:function(){var t=getApp().globalData||{},e=t.token,i=t.userId,a=t.openId,o="".concat((0,r.getHost)(this.env),"/topcube/api/toc/drawLottery/drawLotterySurplus");return n.request({url:o,data:{drawLotterySecret:this.data.lotteryID,sourceType:"MEI_TUAN",userId:i,ecube_sid:e,mini_program_token:e,openId:a}}).then((function(t){if(t&&t.data)return t.data}))},updateDrawTimes:function(t){var e=t.lotteryData;if(t.id===this.data.lotteryID){var r=(e.data||{}).drawLimitCount,i=void 0===r?0:r;this.setData({drawLimitCount:i})}},updateShareTimes:function(t){this.setData({drawLimitCount:t})},logoutInit:function(){this.updateShareTimes(1)},closeLottery:function(){this.data.lancer.event.emit("closeLotteryPop")},turn:function(){var r=this;return e(t().mark((function e(){var i,a,n,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=r.data,a=i.lancer,n=i.isAutoDraw,r.directGoResult=!1,r.data.lancer.event.emit("drawDirectLottery",{name:r.componentName}),o=n?"自动抽奖":"手动抽奖",a&&a.lxReport({type:"MC",bid:"b_cube_0zg8w7b9_mc",valLab:{button_status:o},tag:!0,ctx:r}),a&&a.lxReport({type:"MV",bid:"b_cube_47w6j4w6_mv",valLab:{}});case 6:case"end":return t.stop()}}),e)})))()},close:function(){this.init(!1)},init:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.setData({coverShow:t,count:0}),this.prizeId="",this.activeId="",this.directGoResult=!1},handlePrize:function(t){var e=t.split(","),r=this.data.boxArray;e.forEach((function(t,e){r[e].prizeid=t})),this.partakeID=e[6],this.setData({boxArray:r})},lotteryEffect:function(){var t=this;console.log("🚀 ~ lotteryEffect "),clearTimeout(this.turnTimer),this.directGoResult?this.goResult(this.resp):this.turnTimer=setTimeout((function(){if(Number(t.activeId)!==t.prizeId){var e=7===t.data.count?0:t.data.count+1;t.setData({count:e}),t.data.boxArray.map((function(r){r.location===e&&(t.activeId=r.prizeid)})),t.lotteryEffect()}else t.goResult(t.resp)}),this.data.lotteySingleLastTime)},clearSumTimer:function(){this.lotteryAllTimer&&(clearTimeout(this.lotteryAllLastTime),this.lotteryAllLastTime=null)},requestBack:function(t){var e=this;if(this.setData({hasDrawn:!0}),1001!==t.code)if(this.init(),this.resp=t,this.directGoResult)this.goResult(t);else if(this.lotteryEffect(),t&&0===t.code){var r=t.data;r&&(this.clearSumTimer(),this.lotteryAllTimer=setTimeout((function(){e.data.prizeNames.indexOf(String(r.prizeId))>-1?e.prizeId=Number(r.prizeId):(e.prizeId=Number(e.partakeID),e.resp={code:1004,data:{},msg:"奖品和配置信息未匹配"})}),this.data.lotteryAllLastTime))}else this.clearSumTimer(),this.lotteryAllTimer=setTimeout((function(){e.prizeId=Number(e.partakeID)}),this.data.lotteryAllLastTime);else this.goResult(t)},directLotteryHandle:function(t){var e=(t||{}).from,r=this.data.lancer,i="shareIncentiveBtn"===e?"手动抽奖":"自动抽奖";r&&r.lxReport({type:"MV",bid:"b_cube_0zg8w7b9_mv",valLab:{button_status:i}}),this.turn(),r&&r.lxReport({type:"MV",bid:"b_cube_47w6j4w6_mv",valLab:{}})},goLotteryResult:function(){this.directGoResult=!0;var t=this.properties.lancer;t&&t.lxReport({type:"MC",bid:"b_cube_47w6j4w6_mc"})},goResult:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.data,r=e.lancer,i=e.lotteryEvent;r.event.emit("directLotterySetTipInfo",{code:t.code,data:t.data,msg:t.msg});var n=(0,a.getJumpUrl)(i);(0,a.handleJump)(n,r),r.event.emit("changeShowOrder",3),clearTimeout(this.turnTimer),clearTimeout(this.lotteryAllTimer),this.setData({hasDrawn:!1})},handleLoginBeforeLottery:function(){var t=this,e=getApp();(0,i.isLogin)()?this.turn():e.login().then((function(){t.turn()})).catch((function(t){console.error("login err",t),n.showToast({title:"还未登录哦~登录后才能参与抽奖活动！",icon:"none"})}))},handlePrivateModeLottery:function(){var r=this;return e(t().mark((function i(){var a,o,s,u,c,l,d;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!r.disabled){i.next=2;break}return i.abrupt("return");case 2:return a=r.data,o=a.tmplIdsArr,s=a.bizType,u=a.scenesType,c=a.lancer,l=o.map((function(t){return t.tmplId})).slice(0,3),r.disabled=!0,i.next=7,r.shouldOpenPopup();case 7:if(i.sent){i.next=12;break}return r.handleLoginBeforeLottery(),r.disabled=!1,i.abrupt("return");case 12:d="点击拒绝",n.requestSubscribeMessage({tmplIds:l,_bizType:s,_scenesType:u,success:function(t){var e=Object.keys(t||{}).filter((function(e){return"accept"===t[e]}));console.log("requestSubscribeMessage，success",t,e),e.length>0&&(d="点击允许")},fail:function(t){console.error("fail",t)},complete:function(){var i=e(t().mark((function e(){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.disabled=!1,r.handleLoginBeforeLottery(),r.shouldOpenPopup(!0),t.next=5,r.getSubScribeSetting();case 5:i=t.sent,c&&c.lxReport({type:"MV",bid:"b_cube_e0wiqwtg_mv",valLab:{}}),c&&c.lxReport({type:"MC",bid:"b_cube_e0wiqwtg_mc",valLab:{button_status:d,select_status:i?"按钮打开":"按钮关闭"},tag:!0,ctx:r});case 8:case"end":return t.stop()}}),e)})));return function(){return i.apply(this,arguments)}}()});case 14:case"end":return i.stop()}}),i)})))()},shouldOpenPopup:function(){var r=arguments,i=this;return e(t().mark((function e(){var n,o,s,u,c,l,d,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=r.length>0&&void 0!==r[0]&&r[0],o=i.pureData.key,s=(0,a.dateFormat)("YYYYMMDD"),t.next=5,a.storage.getItem(o);case 5:if(u=t.sent,c=u?JSON.parse(u):{openTimes:0},l=c.date===s,d=+c.openTimes,!(l&&d>=i.data.openTimes)&&i.data.openTimes){t.next=12;break}return t.abrupt("return",!1);case 12:return n&&(p={date:s,openTimes:l?d+1:1},a.storage.setItem(o,JSON.stringify(p))),t.abrupt("return",!0);case 14:case"end":return t.stop()}}),e)})))()},getSubScribeSetting:function(){var t=this.data.tmplIdsArr.map((function(t){return t.tmplId})).slice(0,3);return new Promise((function(e){n.getSetting({withSubscriptions:!0,success:function(r){var i=(r.subscriptionsSetting||{}||{}).itemSettings,a=Object.keys(i||{}).filter((function(t){return i[t]})).some((function(e){return t.includes(e)}));console.log("getSetting",r,a),e(a)},fail:function(){e(!1)}})}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/nine-box-lottery/index.js'});require("lancer-async/components/nine-box-lottery/index.js");$gwx14_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_58 || [];
function gz$gwx14_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'avatar'])
Z([[7],[3,'avatar']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_58=true;
var x=['./lancer-async/components/offical-account-follow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_58_1()
var oFT=_v()
_(r,oFT)
if(_oz(z,0,e,s,gg)){oFT.wxVkey=1
var fGT=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oFT,fGT)
}
oFT.wxXCkey=1
oFT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/offical-account-follow/index.wxml'] = [$gwx14_XC_58, './lancer-async/components/offical-account-follow/index.wxml'];else __wxAppCode__['lancer-async/components/offical-account-follow/index.wxml'] = $gwx14_XC_58( './lancer-async/components/offical-account-follow/index.wxml' );
	;__wxRoute = "lancer-async/components/offical-account-follow/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/offical-account-follow/index.js";define("lancer-async/components/offical-account-follow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,n=require("../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=n(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});function s(e){return new Promise((function(t){a.getStorage({key:e,success:function(e){t(e.data)},fail:function(){t()}})}))}Component({properties:{openId:String,name:String,introduction:String,avatar:String,buttonText:String,jumpPath:String,lxCategory:String,autoHideTime:Number,lancer:Object},data:{show:!1},ready:function(){this.checkShow()},detached:function(){clearTimeout(this.timeoutId)},pageLifetimes:{show:function(){this.checkShow()}},methods:{checkShow:(t=r(o().mark((function e(){var t,n,r,i,a,c=this;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s("offical_account_follow_close_time");case 2:if(!(t=e.sent)){e.next=8;break}if(n=new Date,r=new Date(t),n.getDate()!==r.getDate()){e.next=8;break}return e.abrupt("return");case 8:if(!(i=this.properties.openId)){e.next=14;break}return e.next=12,this.getUnionId();case 12:a=e.sent,this.getPublic(i,a).then((function(e){0===e.isOnline?c.setData({show:!0},(function(){c.sendReport("MV","b_group_o3jclyge_mv"),c.timeoutId=setTimeout((function(){c&&c.hideComp()}),1e3*c.properties.autoHideTime)})):c.setData({show:!1})}));case 14:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)}),getUnionId:function(){return new Promise((function(e){var t=getCurrentPages(),n=t[t.length-1]||{};if(n.lancerData&&n.lancerData.unionId)return e(n.lancerData.unionId);getApp().getWxIds?getApp().getWxIds().then((function(t){var n=t.unionId;e(n)}),(function(){e()})):e()}))},getPublic:function(e,t){return new Promise((function(n,o){a.request({url:"https://wxfans.meituan.com/fans/api/wechat/getFansInfoByUnionId",data:{unionId:t,wechatAppId:e},method:"GET",success:function(e){if(e.data){var t=e.data,r=t.status,i=t.data;0===r&&i?n(i):o()}else o()},fail:function(){o()}})}))},closeComp:function(){this.sendReport("MC","b_group_4b1rlygt_mc"),this.hideComp()},hideComp:function(){this.setData({show:!1},(function(){a.setStorage({key:"offical_account_follow_close_time",data:+new Date})}))},clickFollow:function(){this.sendReport("MC","b_group_o3jclyge_mc"),this.reportClickFollow(),a.navigateTo({url:this.properties.jumpPath})},reportClickFollow:(e=r(o().mark((function e(){var t,n,r,i,s,c;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getUnionId();case 2:t=e.sent,n=getCurrentPages(),r=n[n.length-1]||{},i=r.lancerData||{},s=i.poiId,c=i.poiName,t&&s&&c?a.request({url:"https://wxfans.meituan.com/fans/api/subscribe/setData",data:{unionId:t,scene:"menpiao",appId:this.properties.openId,data:{poiId:s,poiName:c}},method:"POST",success:function(e){console.log("API_REPORT_CLICK_FOLLOW success",e)},fail:function(e){console.log("API_REPORT_CLICK_FOLLOW fail",e)}}):console.log("关注上报失败，缺少数据：",t,s,c);case 7:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),sendReport:function(e,t){var n,o={id:this.properties.openId,title:this.properties.name},r=this.properties.lxCategory;switch(r&&(n={category:r}),e){case"MV":i.default.moduleView(t,o,n);break;case"MC":i.default.moduleClick(t,o,n)}},msgReport:function(e){var t=getApp();t.owl&&t.owl.error&&t.owl.error.pushError({sec_category:"关注公众号信息上报",content:e,category:"jsError",level:"info"},!0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/offical-account-follow/index.js'});require("lancer-async/components/offical-account-follow/index.js");$gwx14_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_59 || [];
function gz$gwx14_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_59=true;
var x=['./lancer-async/components/official-share-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_59_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/official-share-component/index.wxml'] = [$gwx14_XC_59, './lancer-async/components/official-share-component/index.wxml'];else __wxAppCode__['lancer-async/components/official-share-component/index.wxml'] = $gwx14_XC_59( './lancer-async/components/official-share-component/index.wxml' );
	;__wxRoute = "lancer-async/components/official-share-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/official-share-component/index.js";define("lancer-async/components/official-share-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2");Component({properties:{shareInfo:{type:Object,default:{}},oceanInfo:{type:Object,default:{}},lancer:Object},data:{},attached:function(){this.shareInfo=this.data.shareInfo||{};var e=this.data.lancer;e.event.on("updateShareInfo",this.setShareInfo),e.event.on("udpateShareInfoOceanParam",this.setOceanParam);var a=this,t=getCurrentPages(),r=t[t.length-1]||{},n=r.onShareAppMessage;r.onShareAppMessage=function(e){return n.call(this,e),a.reportMv(),a.getShareInfo()}},detached:function(){var e=this.data.lancer;e.event.off("updateShareInfo",this.setShareInfo),e.event.off("udpateShareInfoOceanParam",this.setOceanParam)},methods:{setShareInfo:function(e){var a=e.title,t=void 0===a?"":a,r=e.path,n=void 0===r?"":r,i=e.imageUrl,h=void 0===i?"":i;t&&(this.shareInfo.title=t),n&&(this.shareInfo.path=n),h&&(this.shareInfo.imageUrl=h)},getShareInfo:function(){var e=this.shareInfo,a=e.title,t=e.path,r=e.imageUrl,n={};return a&&(n.title=a),t&&(n.path=t),r&&(n.imageUrl=r),n},setOceanParam:function(e){this.param=e},reportMv:function(){var a=this.data.oceanInfo||{},t=a.virtualPageCid,r=a.shareMvBid,n=a.currentPageCid;t&&r&&n&&getApp().Lancer.config.lx.moduleView(r,e({cid:n,trace:{}},this.param),{cid:t})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/official-share-component/index.js'});require("lancer-async/components/official-share-component/index.js");$gwx14_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_60 || [];
function gz$gwx14_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div community-qrcode-traffic-wrapper'])
Z([3,'handleLongPress'])
Z([3,'handleClick'])
Z([3,'_div img-box'])
Z([3,'bgImage'])
Z([3,'widthFix'])
Z([[7],[3,'bgImage']])
Z([3,'_img qrCodeImg'])
Z([3,'true'])
Z([[7],[3,'qrCodeImg']])
Z([a,[3,'width:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'width']],[1,100]],[3,'rpx;height:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'height']],[1,100]],[3,'rpx;top:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'top']],[1,100]],[3,'rpx; left:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'left']],[1,100]],[3,'rpx; right:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'right']],[1,100]],[3,'rpx;bottom:'],[[2,'*'],[[6],[[7],[3,'qrCodeImageConfig']],[3,'bottom']],[1,100]],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_60=true;
var x=['./lancer-async/components/pepper-community-qrcode-increase-traffic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_60_1()
var oJT=_n('view')
_rz(z,oJT,'class',0,e,s,gg)
var cKT=_mz(z,'view',['bindlongpress',1,'bindtap',1,'class',2],[],e,s,gg)
var oLT=_mz(z,'image',['alt',-1,'class',4,'mode',1,'src',2],[],e,s,gg)
_(cKT,oLT)
_(oJT,cKT)
var lMT=_mz(z,'image',['alt',-1,'class',7,'showMenuByLongpress',1,'src',2,'style',3],[],e,s,gg)
_(oJT,lMT)
_(r,oJT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/pepper-community-qrcode-increase-traffic/index.wxml'] = [$gwx14_XC_60, './lancer-async/components/pepper-community-qrcode-increase-traffic/index.wxml'];else __wxAppCode__['lancer-async/components/pepper-community-qrcode-increase-traffic/index.wxml'] = $gwx14_XC_60( './lancer-async/components/pepper-community-qrcode-increase-traffic/index.wxml' );
	;__wxRoute = "lancer-async/components/pepper-community-qrcode-increase-traffic/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/pepper-community-qrcode-increase-traffic/index.js";define("lancer-async/components/pepper-community-qrcode-increase-traffic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,n=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),s=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),u=["url"],c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),l=getApp(),p=getApp().Lancer.config,g={meituan:"gh_870576f3c6f9",waimai:"gh_72a4eb2d4324",youxuan:"gh_84b9766b95bc"};Component({properties:{bgImage:{type:String,value:""},mtWXAppSwitch:{type:Boolean,value:""},wxRedirectPath:{type:String,value:""},wxAppOpenMode:{type:String,value:""},qrCodeImageConfig:{type:Object,value:{left:"",right:"",top:"",bottom:"",width:"",height:""}},defaultQRCodeImage:{type:String,value:""},lancer:{type:Object}},data:{qrCodeImg:"",tracking:{demo_title:"埋点信息",demo_index:"埋点信息"},target:"meituan"},attached:function(){var e=this;return r(i().mark((function t(){var n,o,r,s,u,c;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=getCurrentPages(),o=n[n.length-1]||{},console.log("page.options>>>>",o.options),t.next=5,e.login();case 5:return r=t.sent,t.next=8,e.getLocation();case 8:if(s=t.sent,u=o.options.dtc_utm_source||"shanghai__qinzi",e.userInfo=r,e.location=s,e.utm_source=u,e.isMmp()){t.next=20;break}return t.next=16,l.getWxIds();case 16:c=t.sent,e.unionid=c.unionId,t.next=21;break;case 20:e.unionid="";case 21:return console.log("userInfo>>>>>>>",r),console.log("location>>>>>>>",s),t.next=25,e.getQRImage();case 25:console.log("before moduleView >>>>",e.utm_source),e.isMmp()?(a.default.moduleView("b_zns6kphg",{dtc_utm_source:e.utm_source}),e.mtWXAppSwitch&&"1"==e.wxAppOpenMode&&e.jump()):a.default.moduleView("b_zns6kphg",{dtc_utm_source:e.utm_source,unionid:e.unionid});case 27:case"end":return t.stop()}}),t)})))()},methods:{login:function(){var e=this;return r(i().mark((function t(){return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",new Promise((function(t){if(e.isMmp())l.loginSdk.login().then((function(e){console.log("mmp login>>>>>>",e),t(e)}));else{var n=getCurrentPages(),o=n[n.length-1]||{};if(o&&o.options&&o.options.token)t({token:o.options.token});else{if(!l.login)return void t({});l.login((function(){if(l.globalData){var e=l.globalData,n=e.uuid,o=e.userId,i=e.token;t({uuid:n,userId:o,token:i})}t({})}))}}})));case 1:case"end":return t.stop()}}),t)})))()},getRequestData:function(){var e,t,n;return t=this.getSource(),n=this.getPlatform(),e="".concat(this.getHost(),"/ziya/customer/dtc/get/qrcode"),console.log("unionid>>>>>>>>",this.unionid),{url:e,unionid:this.unionid,token:this.userInfo?this.userInfo.token:"",lat:this.location?this.location.lat:"",lng:this.location?this.location.lng:"",dtc_utm_source:this.utm_source,source:t,platform:n}},handleClick:function(){a.default.moduleClick("b_n9ee405s"),this.location?this.jump():console.error("getLocation fail")},getRedirectUrl:function(){var e=this.wxRedirectPath;return e&&(e=e.indexOf("?")>=0?"".concat(e,"&"):"".concat(e,"?"),this.userInfo?e+="lng=".concat(this.location.lng,"&lat=").concat(this.location.lat,"&dtc_utm_source=").concat(this.utm_source,"&token=").concat(this.userInfo.token):e+="lng=".concat(this.location.lng,"&lat=").concat(this.location.lat,"&dtc_utm_source=").concat(this.utm_source),console.log("basePath>>>>",this.wxRedirectPath)),e},jump:function(){if(this.isMmp()){var e=this.getRedirectUrl(),t=g[this.data.target];console.log(">>>>>>>>>>>>>>>>>location>>>>>>>>>>>",this.location),console.log("redirectPath>>>>>",e),t&&e?c.navigateToMiniProgram&&c.navigateToMiniProgram({platform:"wx",appId:t,path:e}):console.error("redirect path is empty")}},getQRImage:function(){var e=this.getRequestData(),t=e.url,i=o(e,u),r=this.getEnv(),s=this,l={url:t,data:i};"test"===r&&(l.header={},l.header.swimlane="liruiqi05-umjmt"),c.request(n(n({},l),{},{success:function(e){console.log("res",e);var t=e.data;200===t.code&&t.result?s.setData({qrCodeImg:t.result.qrCodeUrl}):s.setData({qrCodeImg:s.defaultQRCodeImage}),a.default.moduleView("b_in4k1yow")},fail:function(){console.error("get getQRImage fail"),s.setData({qrCodeImg:s.defaultQRCodeImage})}}))},getEnv:function(){var e,t=this.data.lancer.pageInfo.pageId,n=void 0===t?"":t;return"preview"===p.env.renderType?e="local":n.indexOf("test")>=0?e="test":n.indexOf("staging")>=0&&(e="staging"),e||"prod"},isMmp:function(){return"undefined"!=typeof mmp},getLocation:function(){return new Promise((function(e){s.getLocation().then((function(t){console.log("location",t),e({lat:t.latitude,lng:t.longitude})}))}))},getSource:function(){var e="mt_minip";return this.isMmp()&&(e="mt_app"),e},getPlatform:function(){var e=2;return this.isMmp()&&"group"===mmp.getSystemInfoSync().app&&(e=2),e},getHost:function(){var e="https://peppermall.meituan.com",t=this.getEnv(),n=this.getPlatform();return 2==n?"test"===t?e="https://test-g.meituan.com":"prod"==t&&(e="https://peppermall.meituan.com"):1==n&&("test"===t?e="https://pepper.mall.test.sankuai.com":"prod"==t&&(e="https://peppermall.meituan.com")),e},handleLongPress:function(){a.default.moduleClick("b_kcmnsvp0")}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/pepper-community-qrcode-increase-traffic/index.js'});require("lancer-async/components/pepper-community-qrcode-increase-traffic/index.js");$gwx14_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_61 || [];
function gz$gwx14_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loaded']])
Z([3,'stopTouch'])
Z([3,'pop-window-container'])
Z([[2,'!'],[[2,'&&'],[[7],[3,'loaded']],[[7],[3,'display']]]])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'z-index:'],[[7],[3,'zindex']]],[1,';']]])
Z([a,[3,'pop-window-body '],[[7],[3,'contentAnimationClass']]])
Z([a,z[4][1],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'WIDTH']]],[1,';']],[1,'left:']],[1,'50%']],[1,';']],[1,'margin-left:']],[[7],[3,'marginLeft']]],[1,';']]])
Z([3,'hide'])
Z([3,'pop-window-close-icon'])
Z([[2,'>'],[[7],[3,'time']],[1,0]])
Z([[7],[3,'newType']])
Z([[2,'&&'],[[2,'<='],[[7],[3,'time']],[1,0]],[[7],[3,'showCloseBtn']]])
Z([3,'_img'])
Z([3,'https://p0.meituan.net/travelcube/d502349027bd37365a888a842069ab5a3379.png'])
Z([[2,'<='],[[7],[3,'time']],[1,0]])
Z(z[12])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_61=true;
var x=['./lancer-async/components/pop-window/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_61_1()
var tOT=_v()
_(r,tOT)
if(_oz(z,0,e,s,gg)){tOT.wxVkey=1
var ePT=_mz(z,'view',['bindtouchmove',1,'class',1,'hidden',2,'style',3],[],e,s,gg)
var bQT=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oRT=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var xST=_v()
_(oRT,xST)
if(_oz(z,9,e,s,gg)){xST.wxVkey=1
}
var oTT=_v()
_(oRT,oTT)
if(_oz(z,10,e,s,gg)){oTT.wxVkey=1
var fUT=_v()
_(oTT,fUT)
if(_oz(z,11,e,s,gg)){fUT.wxVkey=1
var cVT=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(fUT,cVT)
}
fUT.wxXCkey=1
fUT.wxXCkey=3
}
else{oTT.wxVkey=2
var hWT=_v()
_(oTT,hWT)
if(_oz(z,14,e,s,gg)){hWT.wxVkey=1
var oXT=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(hWT,oXT)
}
hWT.wxXCkey=1
hWT.wxXCkey=3
}
xST.wxXCkey=1
oTT.wxXCkey=1
oTT.wxXCkey=3
oTT.wxXCkey=3
_(bQT,oRT)
var cYT=_n('slot')
_(bQT,cYT)
_(ePT,bQT)
_(tOT,ePT)
}
tOT.wxXCkey=1
tOT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/pop-window/index.wxml'] = [$gwx14_XC_61, './lancer-async/components/pop-window/index.wxml'];else __wxAppCode__['lancer-async/components/pop-window/index.wxml'] = $gwx14_XC_61( './lancer-async/components/pop-window/index.wxml' );
	;__wxRoute = "lancer-async/components/pop-window/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/pop-window/index.js";define("lancer-async/components/pop-window/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../utils/utils.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{name:{type:String,value:"0"},height:{type:Object,value:{per:!1,val:500}},zindex:{type:Number,value:0},type:{type:String},newType:String,customWidthValue:Number,hidePopupByModal:{type:Boolean,value:!0},showCloseBtn:{type:Boolean,value:!0},modalOpenAniClass:{type:String,value:""},contentOpenAniClass:{type:String,value:""},modalCloseAniClass:{type:String,value:""},contentCloseAniClass:{type:String,value:""},scroll:{type:Boolean,value:!1},auto:{type:Boolean,value:!1},openFrequency:{type:String,value:"unlimited"},openTimes:{type:Number,value:0},time:{type:Number,value:0},offsety:{type:Object,value:{per:!1,val:0}},compUuid:String,lancer:Object},data:{display:!1,loaded:!1,marginLeft:0,text:"",top:0,WIDTH:"360rpx"},attached:function(){if(this.initCustomWidth(),this.initStorageName(),"unlimited"===this.data.openFrequency)try{i.removeStorageSync(this.pureData.key)}catch(e){}},detached:function(){clearInterval(this.flag);var e=this.data.lancer;e.event.off(this.windowpop,this.openListen),e.event.off(this.closePop,this.hideListen)},ready:function(){this.autoOpen();var e=this.data,t=e.lancer,a=e.compUuid;this.windowpop=a?"".concat(a,"__windowpop"):"windowpop",this.closePop=a?"".concat(a,"__closePop"):"closePop",this.hideListen=this.hide.bind(this),this.openListen=this.open.bind(this),t.event.on(this.closePop,this.hideListen),t.event.on(this.windowpop,this.openListen)},methods:{initCustomWidth:function(){var e=this.data,t=e.type,a=e.customWidthValue,i=0;switch(t){case"small":i=360;break;case"large":i=600;break;case"custom":i=570}a&&(i=a),this.marginLeft="".concat(.5*-i,"rpx"),this.setData({marginLeft:this.marginLeft,WIDTH:"".concat(i,"rpx")})},initStorageName:function(){this.pureData={key:""};var e=getApp(),t=(e&&e.globalData||{}).userId,a=this.data.lancer,i=(a&&a.pageInfo||{}).pageId,n=t?"".concat("pop-window_openLimit","_").concat(i,"_").concat(t):"".concat("pop-window_openLimit","_").concat(i);this.pureData.key=n},autoOpen:function(){var i=this;return t(e().mark((function t(){var n,s,o,r,l,p,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=(0,a.dateFormat)("YYYYMMDD"),s=i.pureData.key,e.next=4,a.storage.getItem(s);case 4:if(o=e.sent,r=o?JSON.parse(o):{},l=r.date===n,p=+r.openTimes,c=l&&p===i.data.openTimes,!i.data.auto){e.next=21;break}if("everyday"!==i.data.openFrequency){e.next=18;break}if(!c&&i.data.openTimes){e.next=13;break}return e.abrupt("return");case 13:i.open(),u={date:n,openTimes:l?p+1:1},a.storage.setItem(s,JSON.stringify(u)),e.next=19;break;case 18:i.open();case 19:e.next=22;break;case 21:i.hide();case 22:case"end":return e.stop()}}),t)})))()},open:function(){var e=this;this.closeTimer&&clearTimeout(this.closeTimer);var t=this.data,a=t.modalOpenAniClass,n=t.contentOpenAniClass;a&&n?this.setData({display:!0,loaded:!0,modalAnimationClass:a,contentAnimationClass:n},(function(){setTimeout((function(){e.setData({modalAnimationClass:"",contentAnimationClass:""})}),500)})):this.setData({display:!0,loaded:!0}),i.setPageStyle({style:{overflow:"hidden"}}),clearInterval(this.flag),this.willHide()},willHide:function(){var e=this;if(!(this.data.time<=0)){var t=this.data.time;this.text=t,this.setData({text:this.text}),this.flag=setInterval((function(){--t,e.text=t,e.setData({text:e.text}),t<=0&&e.hide()}),1e3)}},hide:function(){var e=this,t=this.data,a=t.modalCloseAniClass,n=t.contentCloseAniClass;a&&n?(this.setData({modalAnimationClass:a,contentAnimationClass:n}),this.closeTimer=setTimeout((function(){e.setData({display:!1,modalAnimationClass:"",contentAnimationClass:""})}),500)):this.setData({display:!1}),i.setPageStyle({style:{overflow:"auto"}}),clearInterval(this.flag)},stopTouch:function(){return!1}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/pop-window/index.js'});require("lancer-async/components/pop-window/index.js");$gwx14_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_62 || [];
function gz$gwx14_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'redeem'])
Z([3,'redpacket-image'])
Z([3,'widthFix'])
Z([[7],[3,'btnImage']])
Z([3,'height: auto'])
Z([[7],[3,'_id']])
Z([[7],[3,'aleadyButtonColor']])
Z([[7],[3,'already']])
Z([[7],[3,'alreadyLink']])
Z([[7],[3,'isalready']])
Z(z[8])
Z([3,'getAlready'])
Z([[7],[3,'failLink']])
Z([[7],[3,'failure']])
Z([[7],[3,'isinit']])
Z([[7],[3,'jumpBtn']])
Z([[7],[3,'jumpClose']])
Z([[7],[3,'lancer']])
Z([[7],[3,'limitText']])
Z([[7],[3,'loginoutMes']])
Z([[7],[3,'maxHeight']])
Z([[7],[3,'modalBgColor']])
Z([[7],[3,'modalImage']])
Z([[7],[3,'out']])
Z([[7],[3,'outLink']])
Z([1,false])
Z([[7],[3,'showBtn']])
Z([[7],[3,'showTotalAmount']])
Z([[7],[3,'statusTextColor']])
Z([[7],[3,'successLink']])
Z([[7],[3,'successShow']])
Z([[7],[3,'totalAmount']])
Z([[7],[3,'unqualified']])
Z([[7],[3,'unqualifiedLink']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_62=true;
var x=['./lancer-async/components/redpacket-big/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_62_1()
var l1T=_n('view')
var a2T=_mz(z,'image',['bindtap',0,'class',1,'mode',1,'src',2,'style',3],[],e,s,gg)
_(l1T,a2T)
var t3T=_mz(z,'redpacket',['_id',5,'aleadyButtonColor',1,'already',2,'alreadyLink',3,'alreadyStatus',4,'alreadyTaken',5,'bind:already',6,'failTaken',7,'failure',8,'init',9,'jumpBtn',10,'jumpClose',11,'lancer',12,'limitText',13,'loginoutMes',14,'maxHeight',15,'modalBgColor',16,'modalImage',17,'out',18,'outTaken',19,'preview',20,'showBtn',21,'showTotalAmount',22,'statusTextColor',23,'success',24,'successShow',25,'totalAmount',26,'unqualified',27,'unqualifiedTaken',28],[],e,s,gg)
_(l1T,t3T)
_(r,l1T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/redpacket-big/index.wxml'] = [$gwx14_XC_62, './lancer-async/components/redpacket-big/index.wxml'];else __wxAppCode__['lancer-async/components/redpacket-big/index.wxml'] = $gwx14_XC_62( './lancer-async/components/redpacket-big/index.wxml' );
	;__wxRoute = "lancer-async/components/redpacket-big/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/redpacket-big/index.js";define("lancer-async/components/redpacket-big/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../utils/utils.js"),i=require("../../utils/utils-redpacket.js");Component({properties:{_id:String,image:String,alreadyImage:String,closePage:Boolean,successShow:Boolean,jumpClose:Boolean,selected:Boolean,modalImage:String,modalBgColor:String,maxHeight:Number,statusTextColor:String,already:String,alreadyLink:String,aleadyButtonColor:String,unqualified:String,out:String,failure:String,showBtn:Boolean,btnText:String,jumpUrl:String,jumpBtnColor:String,showTotalAmount:Boolean,totalAmount:Object,timeout:Number,lancer:Object,success:String,successL:Object,alreadyTaken:String,alreadyTakenL:Object,unqualifiedTaken:String,unqualifiedTakenL:Object,outTaken:String,outTakenL:Object,failTaken:String,failTakenL:Object,limitText:String,limitTime:Number,loginoutMes:String},data:{isinit:!1,show:!1,btnImage:""},attached:function(){this.initCreated(),this._initStatus(),this.moduleReport("MV",{play_type_id:this.data._id},"b_group_v2cfoqg9_mv")},detached:function(){this.limitTimer&&clearTimeout(this.limitTimer)},methods:{redeem:function(){var t=this;this.moduleReport("MC",{play_type_id:this.data._id},"b_group_v2cfoqg9_mc",!0,this),!this.isalready||this.data.alreadyLink?this.limitTimer||(this.limitTimer=setTimeout((function(){t.limitTimer&&(clearTimeout(t.limitTimer),t.limitTimer=null)}),this.data.limitTime),this.setData({isinit:!0})):a.wx.showToast({title:this.data.already,icon:"none"})},getAlready:function(){this.isalready=!0},initCreated:function(){var t=this.data,e=t.success,i=t.successL,n=t.alreadyTaken,r=t.alreadyTakenL,l=t.unqualifiedTaken,o=t.unqualifiedTakenL,u=t.outTaken,s=t.outTakenL,d=t.failTaken,m=t.failTakenL,c=t.btnText,g=t.jumpUrl,h=t.jumpBtnColor,p=t.image;this.setData({jumpBtn:{btnText:c,textColor:h,jumpUrl:g},btnImage:p,alreadyLink:(0,a.getJumpUrl)(n,r),successLink:(0,a.getJumpUrl)(e,i),unqualifiedLink:(0,a.getJumpUrl)(l,o),outLink:(0,a.getJumpUrl)(u,s),failLink:(0,a.getJumpUrl)(d,m)})},_initStatus:function(){var a=this;return e(t().mark((function e(){var n,r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.data._id){t.next=2;break}return t.abrupt("return");case 2:n=a.data.lancer.pageInfo.pageId,r=void 0===n?"":n,(0,i.preRedPacketRequest)(a.data._id,r).then((function(t){var e=t.data,i=e.code,n=e.data;if(0===i){var r=null;if(n&&n.length>0){var l=0;n.forEach((function(t){"CAN_RECEIVE"===t.code&&l++})),l>0&&(r=a.data.image,a.setData({isalready:!1}))}a.data.alreadyImage&&a.setData({btnImage:r||a.data.alreadyImage})}}));case 4:case"end":return t.stop()}}),e)})))()},moduleReport:function(t,e,i,n,r){var l=this.data.lancer.getPageInfo().cid,o=this.data.lancer.getPageInfo().category;(0,a.lxReport)({type:t,cid:l,category:o,bid:i,valLab:e,tag:n,ctx:r})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/redpacket-big/index.js'});require("lancer-async/components/redpacket-big/index.js");$gwx14_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_63 || [];
function gz$gwx14_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_63=true;
var x=['./lancer-async/components/rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_63_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/rich-text/index.wxml'] = [$gwx14_XC_63, './lancer-async/components/rich-text/index.wxml'];else __wxAppCode__['lancer-async/components/rich-text/index.wxml'] = $gwx14_XC_63( './lancer-async/components/rich-text/index.wxml' );
	;__wxRoute = "lancer-async/components/rich-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/rich-text/index.js";define("lancer-async/components/rich-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{editorHTML:{type:String,value:"",observer:function(e){var t=this.formatRichText(e);this.setData({htmlSnip:t})}},level:Number,anchor:{type:String,value:""},bgColor:{type:String,value:""},bdWidth:{type:Number,value:""},bdColor:{type:String,value:""},bdRadius:{type:Number,value:""},outerMargin:{type:Number,value:""},innerPadding:{type:Number,value:""},lancer:{type:Object}},methods:{formatSize:function(e){var t=parseInt(e)||0;return"".concat(t/100,"rem")},formatRichText:function(e){var t=e.replace(/<img/gi,'<img style="max-width:100%;height:auto;display:block;margin-top:0;margin-bottom:0;"'),r=/ql-indent-([0-9]{1,})/g,n=/ql-align-([a-z]{1,})/g;return t=(t=(t=t.replace(/class=[\"|'](.*?)[\"|'].*?/g,(function(e,t){var i=t.split(" ");return e="",i.map((function(t){r.test(t)&&(e+=t.replace(r,(function(e,t){return"padding-left: ".concat(3*t,"em;")}))),n.test(t)&&(e+=t.replace(n,(function(e,t){return"text-align: ".concat(t,";")})))})),'style="'.concat(e,'"')}))).replace(/<blockquote/gi,'<blockquote style="border-left: .2em solid #ccc;margin-bottom: 5px;margin-top: 5px;padding-left: 16px;"')).replace(/<pre/gi,'<pre style="background-color: #23241f; color: #f8f8f2; overflow: visible; white-space: pre-wrap;margin-bottom: 5px;margin-top: 5px; padding: 5px 10px; border-radius: 3px; "')},jump2Anchor:function(r){var n=this.createSelectorQuery(),i=".anchor-".concat(this.data.anchor);n.select(i).boundingClientRect(),n.selectViewport().scrollOffset(),n.exec((function(n){var i=e(n,2),a=i[0],o=i[1],c=a&&a.height||0,l=a&&a.top||0,p=o&&o.scrollTop||0;t.pageScrollTo({scrollTop:p+l-c/2-r})}))},listenJump:function(e){var t=e.href,r=e.offsetTop;console.log("href",t,this.data.anchor),t===this.data.anchor&&this.jump2Anchor(r||0)}},attached:function(){var e=this.data.lancer;this.listen=this.listenJump.bind(this),e.event.on("jump2AnchorPoint",this.listen)},detached:function(){this.data.lancer.event.off("jump2AnchorPoint",this.listen)}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/rich-text/index.js'});require("lancer-async/components/rich-text/index.js");$gwx14_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_64 || [];
function gz$gwx14_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box-image'])
Z([3,'widthFix'])
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_64=true;
var x=['./lancer-async/components/save-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_64_1()
var o6T=_mz(z,'image',['class',0,'mode',1,'src',1],[],e,s,gg)
_(r,o6T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/save-image/index.wxml'] = [$gwx14_XC_64, './lancer-async/components/save-image/index.wxml'];else __wxAppCode__['lancer-async/components/save-image/index.wxml'] = $gwx14_XC_64( './lancer-async/components/save-image/index.wxml' );
	;__wxRoute = "lancer-async/components/save-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/save-image/index.js";define("lancer-async/components/save-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{image:String,saveButtonTop:Number,saveButtonWidth:Number,saveButtonHeight:Number,saveButtonImage:String,tipText:String,tipTop:Number,tipSize:Number,tipColor:String,lancer:Object},data:{},attached:function(){},detached:function(){},methods:{saveImage:function(){t.downloadFile({url:this.data.image,success:function(e){200===e.statusCode&&t.saveImageToPhotosAlbum({_mt:{sceneToken:"pt-fb31a60ede6b3151"},filePath:e.tempFilePath,success:function(){t.showToast({title:"保存成功"})},fail:function(){t.showToast({title:"保存失败，请检查权限"})}})}})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/save-image/index.js'});require("lancer-async/components/save-image/index.js");$gwx14_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_65 || [];
function gz$gwx14_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
Z([[7],[3,'isSkeleton']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_65=true;
var x=['./lancer-async/components/separate-city-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_65_1()
var f9T=_v()
_(r,f9T)
var c0T=function(oBU,hAU,cCU,gg){
var lEU=_n('base-component')
_rz(z,lEU,'tree',2,oBU,hAU,gg)
_(cCU,lEU)
return cCU
}
f9T.wxXCkey=4
_2z(z,0,c0T,e,s,gg,f9T,'item','index','index')
var o8T=_v()
_(r,o8T)
if(_oz(z,3,e,s,gg)){o8T.wxVkey=1
}
o8T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/separate-city-container/index.wxml'] = [$gwx14_XC_65, './lancer-async/components/separate-city-container/index.wxml'];else __wxAppCode__['lancer-async/components/separate-city-container/index.wxml'] = $gwx14_XC_65( './lancer-async/components/separate-city-container/index.wxml' );
	;__wxRoute = "lancer-async/components/separate-city-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/separate-city-container/index.js";define("lancer-async/components/separate-city-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/utils.js");Component({properties:{previewId:{type:Number,value:0},selected:{type:Boolean,value:!1},useLoading:{type:Boolean,value:!1},useReal:{type:Boolean,value:!1},tree:Array,lancer:Object},data:{elements:[],noneMatch:!1,isSkeleton:!0},attached:function(){this.init()},detached:function(){},ready:function(){},methods:{init:function(){var n=this;return r(e().mark((function r(){var a,i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.tree,i=(a||[]).map((function(e){var r=e||{},n=r.slots,a=r.props,i=(n&&n[0]||{}).children,s=void 0===i?[]:i;return t(t({},a),{},{children:s})})),e.next=4,n.getCurrentCityId();case 4:s=e.sent,i=i.filter((function(e){return n.isMatch(e.cities,s+"")})),n.setData({elements:i,isSkeleton:!1});case 7:case"end":return e.stop()}}),r)})))()},getCurrentCityId:function(){var t=this;return r(e().mark((function r(){var a,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.data.useReal,i=0,!a){e.next=14;break}return e.next=5,(0,n.getLocalCity)();case 5:if(e.t1=e.sent,e.t1){e.next=8;break}e.t1={};case 8:if(e.t0=e.t1.id,e.t0){e.next=11;break}e.t0=-1;case 11:i=e.t0,e.next=23;break;case 14:return e.next=16,(0,n.getCityId)();case 16:if(e.t3=e.sent,e.t3){e.next=19;break}e.t3={};case 19:if(e.t2=e.t3.ci,e.t2){e.next=22;break}e.t2=-1;case 22:i=e.t2;case 23:return e.abrupt("return",i);case 24:case"end":return e.stop()}}),r)})))()},isMatch:function(e,t){if(!e||!t)return!1;try{e=e.replace(/ /g,"").replace(/，/g,",").split(",")}catch(t){e=[]}return e.includes(t)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/separate-city-container/index.js'});require("lancer-async/components/separate-city-container/index.js");$gwx14_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_66 || [];
function gz$gwx14_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'card-container '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'itemData']],[3,'venuesHeadConfig']],[[6],[[6],[[7],[3,'itemData']],[3,'venuesHeadConfig']],[3,'backgroundImage']]],[1,'card-container-bgimg'],[1,'card-container-bgcolor']]])
Z([a,[3,'background-image: url('],[[6],[[6],[[7],[3,'itemData']],[3,'venuesHeadConfig']],[3,'backgroundImage']],[3,');']])
Z([[6],[[7],[3,'itemData']],[3,'venuesHeadConfig']])
Z([3,'handleJump'])
Z([3,'card-header'])
Z([[7],[3,'itemData']])
Z([3,'header-title'])
Z([3,'aspectFit'])
Z([[6],[[6],[[7],[3,'itemData']],[3,'venuesHeadConfig']],[3,'image']])
Z([3,'arrow'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/travelcube/00cc3d4717ceda5515070406f424fbb1441.png'])
Z([[6],[[7],[3,'itemData']],[3,'displayList']])
Z([3,'unique'])
Z(z[3])
Z([3,'card-item'])
Z([[7],[3,'index']])
Z(z[5])
Z([3,'item-image'])
Z(z[10])
Z([[6],[[6],[[7],[3,'item']],[3,'picture']],[3,'picUrl']])
Z([3,'item-price-wrap'])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([3,'item-price-container'])
Z([[6],[[6],[[7],[3,'item']],[3,'price']],[3,'price']])
Z([[6],[[6],[[7],[3,'item']],[3,'price']],[3,'marketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_66=true;
var x=['./lancer-async/components/special-group-purchase/components/shop-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_66_1()
var tGU=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eHU=_v()
_(tGU,eHU)
if(_oz(z,2,e,s,gg)){eHU.wxVkey=1
var bIU=_mz(z,'view',['bind:tap',3,'class',1,'data-info',2],[],e,s,gg)
var oJU=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(bIU,oJU)
var xKU=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(bIU,xKU)
_(eHU,bIU)
}
var oLU=_v()
_(tGU,oLU)
var fMU=function(hOU,cNU,oPU,gg){
var oRU=_mz(z,'view',['bind:tap',14,'class',1,'data-index',2,'data-info',3],[],hOU,cNU,gg)
var lSU=_mz(z,'image',['class',18,'mode',1,'src',2],[],hOU,cNU,gg)
_(oRU,lSU)
var aTU=_n('view')
_rz(z,aTU,'class',21,hOU,cNU,gg)
var tUU=_v()
_(aTU,tUU)
if(_oz(z,22,hOU,cNU,gg)){tUU.wxVkey=1
var eVU=_n('view')
_rz(z,eVU,'class',23,hOU,cNU,gg)
var bWU=_v()
_(eVU,bWU)
if(_oz(z,24,hOU,cNU,gg)){bWU.wxVkey=1
}
var oXU=_v()
_(eVU,oXU)
if(_oz(z,25,hOU,cNU,gg)){oXU.wxVkey=1
}
bWU.wxXCkey=1
oXU.wxXCkey=1
_(tUU,eVU)
}
else{tUU.wxVkey=2
}
tUU.wxXCkey=1
_(oRU,aTU)
_(oPU,oRU)
return oPU
}
oLU.wxXCkey=4
_2z(z,12,fMU,e,s,gg,oLU,'item','index','unique')
eHU.wxXCkey=1
eHU.wxXCkey=3
_(r,tGU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/special-group-purchase/components/shop-card/index.wxml'] = [$gwx14_XC_66, './lancer-async/components/special-group-purchase/components/shop-card/index.wxml'];else __wxAppCode__['lancer-async/components/special-group-purchase/components/shop-card/index.wxml'] = $gwx14_XC_66( './lancer-async/components/special-group-purchase/components/shop-card/index.wxml' );
	;__wxRoute = "lancer-async/components/special-group-purchase/components/shop-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/special-group-purchase/components/shop-card/index.js";define("lancer-async/components/special-group-purchase/components/shop-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemData:{type:Object,value:{}}},data:{},methods:{handleJump:function(e){var t=e.currentTarget.dataset||{},n=t.index,a=t.info;this.triggerEvent("jumpVenue",{info:a,index:n})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/special-group-purchase/components/shop-card/index.js'});require("lancer-async/components/special-group-purchase/components/shop-card/index.js");$gwx14_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_67 || [];
function gz$gwx14_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activityList']])
Z([3,'item'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'displayList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'displayList']],[3,'length']],[1,0]]])
Z([3,'jumpVenue'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_67=true;
var x=['./lancer-async/components/special-group-purchase/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_67_1()
var oZU=_v()
_(r,oZU)
var f1U=function(h3U,c2U,o4U,gg){
var o6U=_v()
_(o4U,o6U)
if(_oz(z,2,h3U,c2U,gg)){o6U.wxVkey=1
var l7U=_mz(z,'shop-card',['bind:jumpVenue',3,'itemData',1],[],h3U,c2U,gg)
_(o6U,l7U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
return o4U
}
oZU.wxXCkey=4
_2z(z,0,f1U,e,s,gg,oZU,'item','index','item')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/special-group-purchase/index.wxml'] = [$gwx14_XC_67, './lancer-async/components/special-group-purchase/index.wxml'];else __wxAppCode__['lancer-async/components/special-group-purchase/index.wxml'] = $gwx14_XC_67( './lancer-async/components/special-group-purchase/index.wxml' );
	;__wxRoute = "lancer-async/components/special-group-purchase/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/special-group-purchase/index.js";define("lancer-async/components/special-group-purchase/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),r=require("../../../utils/performance.js"),o=t(require("./config.js")),s=require("./utils/solveData.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),u=getApp(),l={2:"双卡片会场",4:"四卡片会场",3:"三卡片会场"};Component({properties:{activitys:{type:Array,value:[]},lancer:Object},data:{activityList:[]},attached:function(){this.activityApiReta={discount:this.getDiscountFun,groupMeal:this.getGroupMealFunc,sale:this.getActivityFun},this.init(),this.loginStatus=u.globalData&&u.globalData.token||!1,r.lancerPerformance.setAttachedTag()},pageLifetimes:{show:function(){this.loginStatus||this.init()}},methods:{init:function(){console.log("activitys",this.data.activitys);var t=this.properties.activitys.map((function(t){return t.venuesType}));this.getActivityListByIds(t)},solveColumnAdapted:function(t,e){var i=this;if(t.length){var a=this.properties.activitys,o=t[0]||[],s=[];if(2===e){var c=t[1]||[];s=o.length<2&&c.length<2?[]:o.length>2&&c.length>2?[n(n({},a[0]),{},{displayList:o.slice(0,2)}),n(n({},a[1]),{},{displayList:c.slice(0,2)})]:o.length<2&&c.length>2?[n(n({},a[1]),{},{displayList:c.slice(0,4)})]:c.length<2&&o.length>2?[n(n({},a[0]),{},{displayList:o.slice(0,4)})]:[n(n({},a[0]),{},{displayList:o.length>2?o.slice(0,2):o}),n(n({},a[1]),{},{displayList:c.length>2?c.slice(0,2):c})]}else s=[n(n({},a[0]),{},{displayList:o.length<4?[]:o.splice(0,4)})];var u=Date.now();this.setData({activityList:s},(function(){var t=Date.now();i.data.activityList.forEach((function(t){i.reportMV(t)})),r.lancerPerformance.setModuleFmp({name:"lancer-special-group",time:t,request:{setDataStart:u,setData:t}})})),getApp()&&getApp().event&&getApp().event.emit("SPECIAL_GROUP_RENDER")}},getActivityListByIds:function(t){var n=this;return i(e().mark((function i(){var a,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=[],t.length>1&&t.sort((function(t,e){return(t.sortKey||0)-(e.sortKey||0)})),t.forEach((function(t){a.push(n.activityApiReta[t]())})),e.next=5,Promise.all(a);case 5:r=e.sent,console.log("🚀 ~ getActivityListByIds:function ~ activityList:",r),n.solveColumnAdapted(r,t.length);case 8:case"end":return e.stop()}}),i)})))()},getActivityFun:function(){var t=this;return i(e().mark((function i(){var n,r,l,p,d,v,h,g;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,u.getCityInfo({useIpGeo:!0,timeout:3750});case 2:return t.cityInfo=e.sent,n=t.cityInfo||{},r=n.id,l=void 0===r?0:r,p=n.lat,d=void 0===p?0:p,v=n.lng,h=void 0===v?0:v,e.prev=4,e.next=7,(0,a.request)({url:o.default.commonAPI,data:{bizcode:"nib.general.joy_v3",cityid:l,lat:d,lng:h,scene:"joy_nine_point_nine_saving_money",cseplatform:"2",cseverionname:"8.39.103"},method:"GET",header:{mpsource:"wechat",appname:"meituan",csecuserid:u.globalData.userId||-1,csecuuid:u.globalData.uuid||c.getStorageSync("uuid")||""}});case 7:return g=e.sent,e.abrupt("return",(0,s.solveDataFun)(g));case 11:return e.prev=11,e.t0=e.catch(4),console.error("请求活动数据失败:",e.t0),e.abrupt("return",[]);case 15:case"end":return e.stop()}}),i,null,[[4,11]])})))()},getDiscountFun:function(){return i(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",Promise.resolve());case 1:case"end":return t.stop()}}),t)})))()},getGroupMealFunc:function(){return i(e().mark((function t(){return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",Promise.resolve());case 1:case"end":return t.stop()}}),t)})))()},reportMC:function(t,e){var i=e>=0?"b_cube_sszvr5f1_mc":"b_cube_q32hhu5n_mc",a=t||{},r=a.displayList,o=a.venuesType,c=s.promotionTypes[o]||{},u=c.bu_code,p=c.area_title,d=c.item_type,v={bu_code:u,area_title:p,area_type:l[r.length]};if(e>=0){var h=r[e];this.lxReportFunc("MC",i,n(n({},v),{},{item_id:h.productId,item_type:d,item_index:e}),!0)}else this.lxReportFunc("MC",i,v,!0)},reportMV:function(t){var e=this,i=t||{},a=i.venuesType,r=i.displayList,o=void 0===r?[]:r,c=s.promotionTypes[a]||{},u=c.bu_code,p=c.area_title,d=c.item_type,v={bu_code:u,area_title:p,area_type:l[o.length]};this.lxReportFunc("MV","b_3gov1jpp",{bu_code:u,area_title:p}),this.lxReportFunc("MV","b_cube_q32hhu5n_mv",v,!0),o.forEach((function(t,i){e.lxReportFunc("MV","b_cube_sszvr5f1_mv",n(n({},v),{},{item_id:t&&t.productId,item_type:d,item_index:i}))}))},lxReportFunc:function(t,e,i){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],a=this.data.lancer;a.lxReport&&a.lxReport({type:t,bid:e,valLab:i,tag:n,ctx:this})},navigateToUrl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";c.navigateTo({url:t,fail:function(e){console.log({err:e,url:t})}})},jumpVenue:function(t){var e=this,i=t&&t.detail||{},n=i.info,a=i.index,r=n.venuesHeadConfig,o=n.displayList,c=n.venuesType,l=u.globalData&&u.globalData.token||!1,p=(this.activityApiReta.cityInfo||{}).id,d=void 0===p?0:p,v="";if(a>=0){var h=(o[a]||{}).productId,g=void 0===h?"":h,m=s.promotionTypes[c].jump_url;v=m?"".concat("/index/pages/h5/h5?weburl=").concat(encodeURIComponent("".concat(m).concat(g,"&ci=").concat(d,"&customCityId=").concat(d))):"/index/pages/mt/mt"}else v="".concat("/index/pages/h5/h5?weburl=").concat(encodeURIComponent("".concat(r.jumpUrl,"&ci=").concat(d,"&customCityId=").concat(d)));l?this.navigateToUrl(v):u&&u.accountSDK&&u.accountSDK.login({waitBack:!0}).then((function(){e.navigateToUrl(v)})),this.reportMC(n,a)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/special-group-purchase/index.js'});require("lancer-async/components/special-group-purchase/index.js");$gwx14_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_68 || [];
function gz$gwx14_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'elements']],[[2,'>'],[[6],[[7],[3,'elements']],[3,'length']],[1,0]]])
Z([a,[3,'tab-container '],[[2,'?:'],[[2,'=='],[[7],[3,'fixed']],[1,'bottom']],[1,'bottom'],[1,'']],[[2,'?:'],[[2,'=='],[[7],[3,'fixed']],[1,'top']],[1,'top'],[1,'']]])
Z([a,[3,'flex-direction: '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[7],[3,'position']],[1,'top']],[[2,'!=='],[[7],[3,'fixed']],[1,'bottom']]],[1,'column'],[1,'column-reverse']],[3,';']])
Z([3,'tab-title-wrap'])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'totalHeight']],[1,0]],[[2,'=='],[[7],[3,'fixed']],[1,'top']]],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'totalHeight']]],[1,'px']],[1,'']],z[2][3]])
Z([[7],[3,'elements']])
Z([3,'index'])
Z([3,'onClickTab'])
Z([a,[3,'tab-title-item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'currentTabIndex']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'target']])
Z([a,[3,'background: '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'currentTabIndex']]],[[6],[[7],[3,'styles']],[3,'actbackground']],[[6],[[7],[3,'styles']],[3,'background']]],[3,';width: '],[[6],[[7],[3,'item']],[3,'elementWidth']],z[2][3]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'image']],[[6],[[7],[3,'item']],[3,'actimage']]])
Z([3,'tab-title-image'])
Z([3,'default-img img'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([3,'height: auto'])
Z([3,'active-img img'])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'actimage']])
Z(z[17])
Z([[6],[[7],[3,'styles']],[3,'hasSlider']])
Z([[2,'=='],[[7],[3,'fixed']],[1,'bottom']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'item']],[3,'background']])
Z([[6],[[7],[3,'item']],[3,'children']])
Z([[7],[3,'currentTabIndex']])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'lancer']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_68=true;
var x=['./lancer-async/components/tab-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_68_1()
var t9U=_v()
_(r,t9U)
if(_oz(z,0,e,s,gg)){t9U.wxVkey=1
var e0U=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var bAV=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oDV=_v()
_(bAV,oDV)
var fEV=function(hGV,cFV,oHV,gg){
var oJV=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'id',3,'style',4],[],hGV,cFV,gg)
var lKV=_v()
_(oJV,lKV)
if(_oz(z,12,hGV,cFV,gg)){lKV.wxVkey=1
var aLV=_n('view')
_rz(z,aLV,'class',13,hGV,cFV,gg)
var tMV=_mz(z,'image',['class',14,'mode',1,'src',2,'style',3],[],hGV,cFV,gg)
_(aLV,tMV)
var eNV=_mz(z,'image',['class',18,'mode',1,'src',2,'style',3],[],hGV,cFV,gg)
_(aLV,eNV)
_(lKV,aLV)
}
lKV.wxXCkey=1
lKV.wxXCkey=3
_(oHV,oJV)
return oHV
}
oDV.wxXCkey=4
_2z(z,5,fEV,e,s,gg,oDV,'item','index','index')
var oBV=_v()
_(bAV,oBV)
if(_oz(z,22,e,s,gg)){oBV.wxVkey=1
}
var xCV=_v()
_(bAV,xCV)
if(_oz(z,23,e,s,gg)){xCV.wxVkey=1
}
oBV.wxXCkey=1
xCV.wxXCkey=1
_(e0U,bAV)
var bOV=_v()
_(e0U,bOV)
var oPV=function(oRV,xQV,fSV,gg){
var hUV=_mz(z,'tab-element',['background',26,'children',1,'current',2,'index',3,'lancer',4],[],oRV,xQV,gg)
_(fSV,hUV)
return fSV
}
bOV.wxXCkey=4
_2z(z,24,oPV,e,s,gg,bOV,'item','index','index')
_(t9U,e0U)
}
t9U.wxXCkey=1
t9U.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/tab-container/index.wxml'] = [$gwx14_XC_68, './lancer-async/components/tab-container/index.wxml'];else __wxAppCode__['lancer-async/components/tab-container/index.wxml'] = $gwx14_XC_68( './lancer-async/components/tab-container/index.wxml' );
	;__wxRoute = "lancer-async/components/tab-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/tab-container/index.js";define("lancer-async/components/tab-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2");Component({properties:{position:{type:String,value:"top"},fixed:{type:String,value:"none"},height:{type:Number,value:0},start:{type:Number,value:1},searchStartKey:{type:String,value:""},rows:{type:Number,value:2},styles:{type:Object,value:{color:"#fff",background:"#950800",actcolor:"#ffe401",tabPaddingTop:0,tabPaddingBottom:0,actbackground:"#950800",slidercolor:"#ffe401",sliderbackground:"#fff",hasSlider:!0,barWidth:1,barBorderRadius:0,actFontWeight:100}},tree:{type:Array,value:[]},lancer:Object},data:{currentTabIndex:0,elements:[],minHeight:0,rowsNumArr:[],barStyle:"",tabheight:"",sliderStyle:"",totalHeight:64},attached:function(){var t=this,e=this.data.lancer;this.setTotalHeight=function(e){t.setData({totalHeight:e})},e.event.on("navigation-bar:update_height",this.setTotalHeight),this.init()},detached:function(){this.data.lancer.event.off("navigation-bar:update_height",this.setTotalHeight)},ready:function(){},methods:{init:function(){var e=this,r=this.data,a=r.start,i=r.tree,n=r.rows,o=a-1,s=(i||[]).map((function(e){var r=e||{},a=r.slots,i=r.props,n=(a&&a[0]||{}).children,o=void 0===n?[]:n;return t(t({},i),{},{children:o})})),c=this.setRowsNumArr(n,s);s.forEach((function(t,r){t.elementWidth=e.elementWidth(r,c)}));var d=this.getBaseStyle(),l=this.setSliderStyle(n,c,o);this.setData(t({currentTabIndex:o,rowsNumArr:c,elements:s,sliderStyle:l},d))},setRowsNumArr:function(t,e){var r=new Array(t),a=e.length;if(a&&t){for(var i=Math.floor(a/t),n=a%t,o=0;o<t;o++)r[o]=i;if(t>1&&t<4&&n)for(var s=0;s<n;s++)r[s]=r[s]+1}return r},setSliderStyle:function(t,e,r){var a=0,i=0,n=0;if(r>-1){var o=this.getCurrentRow(r,e),s=o.currentRow,c=o.currentRowIndex,d=this.data.styles||{},l=d.tabPaddingTop,u=void 0===l?0:l,h=d.tabPaddingBottom,g=void 0===h?0:h;a=100/e[s]+"%",i=(80+g+u)*(s+1-t)+"rpx",n=100/e[s]*c+"%"}return this.object2string({width:a,"margin-top":i,"margin-left":n})},getCurrentRow:function(t,e){var r=0,a=t,i=this.data.rows;if(i>1&&i<4)for(var n=0,o=0;o<i;o++)if(t<(n+=e[o])){r=o,a=t-n+e[o];break}return{currentRow:r,currentRowIndex:a}},onClickTab:function(t){var e=t.currentTarget.dataset.index,r=this.data,a=r.rows,i=r.rowsNumArr,n=this.setSliderStyle(a,i,e);this.setData({currentTabIndex:e,sliderStyle:n})},object2string:function(t){return Object.keys(t).map((function(e){return"".concat(e,":").concat(t[e],";")})).join("")},elementWidth:function(t,e){var r=this.getCurrentRow(t,e).currentRow;return"".concat(100/e[r],"%;")},getBaseStyle:function(){var e=this.data.styles,r=e||{},a=r.color,i=r.actcolor,n=r.barWidth,o=r.slidercolor,s=r.actFontWeight,c=r.barBorderRadius;n<=1&&n>0?n=100*n+"%":n>1?n+="rpx":n="100%";var d=this.object2string({width:n,background:o,"border-radius":"".concat(c,"rpx")}),l=e.tabPaddingTop,u=e.tabPaddingBottom,h={};return(l||u)&&(h={"padding-top":"".concat(l,"rpx"),"padding-bottom":"".concat(u,"rpx")}),{activeTabStyle:this.object2string(t(t({},h),{},{color:i,"font-weight":s})),defaultTabStyle:this.object2string(t(t({},h),{},{color:a})),barStyle:d}}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/tab-container/index.js'});require("lancer-async/components/tab-container/index.js");$gwx14_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_69 || [];
function gz$gwx14_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'children']],[[2,'>'],[[6],[[7],[3,'children']],[3,'length']],[1,0]]])
Z([[7],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_69=true;
var x=['./lancer-async/components/tab-container/tab-element/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_69_1()
var cWV=_v()
_(r,cWV)
if(_oz(z,0,e,s,gg)){cWV.wxVkey=1
var oXV=_n('base-component')
_rz(z,oXV,'tree',1,e,s,gg)
_(cWV,oXV)
}
cWV.wxXCkey=1
cWV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/tab-container/tab-element/index.wxml'] = [$gwx14_XC_69, './lancer-async/components/tab-container/tab-element/index.wxml'];else __wxAppCode__['lancer-async/components/tab-container/tab-element/index.wxml'] = $gwx14_XC_69( './lancer-async/components/tab-container/tab-element/index.wxml' );
	;__wxRoute = "lancer-async/components/tab-container/tab-element/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/tab-container/tab-element/index.js";define("lancer-async/components/tab-container/tab-element/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0},properties:{index:{type:Number,value:-1},current:{type:Number,value:-1,observer:function(t){var e=this.data,r=e.show,a=e.index;r&&a!==t?this.setData({show:!1}):r||a!==t||this.setData({show:!0})}},background:{type:String,value:""},children:Array,lancer:Object},data:{show:!1}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/tab-container/tab-element/index.js'});require("lancer-async/components/tab-container/tab-element/index.js");$gwx14_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_70 || [];
function gz$gwx14_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([a,[3,'_div component-text '],[[2,'&&'],[[7],[3,'selected']],[1,'section-selected']]])
Z([a,[3,' '],[[2,'+'],[[2,'+'],[1,'padding:'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'/'],[[6],[[7],[3,'layout']],[3,'margin']],[1,2]],[1,'rpx ']],[[6],[[7],[3,'layout']],[3,'margin']]],[1,'rpx']]],[1,';']]])
Z([[2,'==='],[[7],[3,'isShare']],[1,'share']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_70=true;
var x=['./lancer-async/components/text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_70_1()
var aZV=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var t1V=_v()
_(aZV,t1V)
if(_oz(z,3,e,s,gg)){t1V.wxVkey=1
var e2V=_n('slot')
_(t1V,e2V)
}
else{t1V.wxVkey=2
var b3V=_n('slot')
_(t1V,b3V)
}
t1V.wxXCkey=1
_(r,aZV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/text/index.wxml'] = [$gwx14_XC_70, './lancer-async/components/text/index.wxml'];else __wxAppCode__['lancer-async/components/text/index.wxml'] = $gwx14_XC_70( './lancer-async/components/text/index.wxml' );
	;__wxRoute = "lancer-async/components/text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/text/index.js";define("lancer-async/components/text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../utils/utils.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{selected:{type:Boolean,value:!1},anchor:{type:String},text:{type:String,observer:function(t){this.setData({keepWrapText:t?t.replace(/\n/g,"<br>"):""})}},link:String,linkL:Object,lancer:Object,styles:{type:Object,value:{color:"#666",fontsize:30,lineheight:30,textalign:"center",padding:30,left:0,top:0},observer:function(t){this.setData({textStyle:"padding:"+t.padding+"rpx;color:"+t.color+";line-height:"+t.lineheight+"rpx;font-size:"+t.fontsize+"rpx;left:"+t.left+"rpx;top:"+t.top+"rpx;text-align:"+t.textalign+";"})}},layout:{type:Object,value:{background:"#f5f5f5",borderwidth:1,bordercolor:"#000",borderradius:0,margin:30},observer:function(t){this.setData({textWrapStyle:"background:"+t.background+";border:"+t.borderwidth+"rpx solid "+t.bordercolor+";border-radius:"+t.borderradius+"rpx;"})}}},data:{isShare:"",keepWrapText:"",textWrapStyle:"",textStyle:""},attached:function(){var t=this.data.lancer;if(this.listen=this.listenJump.bind(this),t.event.on("jump2AnchorPoint",this.listen),this.data.link&&"{"===this.data.link[0]){var r=null;try{r=JSON.parse(this.data.link)}catch(t){}r&&"share"===r.event&&"object"===e(r.props)&&this.setData({isShare:r.event})}},detached:function(){this.data.lancer.event.off("jump2AnchorPoint",this.listen)},methods:{jump:function(){var t=(0,r.getJumpUrl)(this.data.link,this.data.linkL);(0,r.handleJump)(t,this.data.lancer)},jump2Anchor:function(e){var r=this.createSelectorQuery(),a=".anchor-".concat(this.data.anchor);r.select(a).boundingClientRect(),r.selectViewport().scrollOffset(),r.exec((function(r){var a=t(r,2),n=a[0],o=a[1],l=n&&n.height||0,s=n&&n.top||0,c=o&&o.scrollTop||0;i.pageScrollTo({scrollTop:c+s-l/2-e})}))},listenJump:function(t){var e=t.href,r=t.offsetTop;e===this.data.anchor&&this.jump2Anchor(r||0)}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/text/index.js'});require("lancer-async/components/text/index.js");$gwx14_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_71 || [];
function gz$gwx14_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'elements']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_71=true;
var x=['./lancer-async/components/user-portrait-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_71_1()
var x5V=_v()
_(r,x5V)
var o6V=function(c8V,f7V,h9V,gg){
var cAW=_n('base-components')
_rz(z,cAW,'tree',2,c8V,f7V,gg)
_(h9V,cAW)
return h9V
}
x5V.wxXCkey=4
_2z(z,0,o6V,e,s,gg,x5V,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/user-portrait-container/index.wxml'] = [$gwx14_XC_71, './lancer-async/components/user-portrait-container/index.wxml'];else __wxAppCode__['lancer-async/components/user-portrait-container/index.wxml'] = $gwx14_XC_71( './lancer-async/components/user-portrait-container/index.wxml' );
	;__wxRoute = "lancer-async/components/user-portrait-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/user-portrait-container/index.js";define("lancer-async/components/user-portrait-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0});Component({properties:{tree:Array,lancer:Object},data:{elements:[]},attached:function(){},ready:function(){this.init()},methods:{init:function(){var i=this;return n(e().mark((function n(){var u,a,o,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return u=i.data.tree,a=(u||[]).map((function(e,t){var n=e||{},i=n.slots,u=n.props,a=(i&&i[0]||{}).children,o=void 0===a?[]:a;return r(r({},u),{},{children:o,elementIdx:t})})),o=a.filter((function(e){return i.judgeLoginState(e)})),e.next=5,i.judgeHitRule(a);case 5:s=e.sent,(a=[].concat(t(o),t(s))).sort((function(e,t){return e.elementIdx-t.elementIdx})),c=[],a=a.filter((function(e){var t=e.elementIdx;return!c.includes(t)&&(c.push(t),!0)})),i.setData({elements:a});case 11:case"end":return e.stop()}}),n)})))()},judgeLoginState:function(e){var t=getApp().globalData,r=t.userId,n=t.token,i=e||{},u=i.id,a=i.mock,o=i.userRuleType,s=this.data.lancer,c=(s&&s.getPageInfo()||{}).pageId;if(n&&r){if("haslogin"===o)return!0}else if(0===u&&"hit"===o||"unlogin"===o)return!0;return!(!a||!c||!c.includes("preview")&&!c.includes("test"))},judgeHitRule:function(e){return new Promise((function(t){var r=[],n=[];if(e.forEach((function(e){var t=e||{},i=t.id,u=t.userRuleType;"hit"===u?r.push(i):"unhit"===u&&n.push(e)})),r.length>0){var u=getApp().globalData,a=u.uuid,o=u.token,s=u.userId,c=!1;i.request({url:"https://ihotel.meituan.com/topcube/api/toc/userprofile/judgeUserConditionWithGroup",data:JSON.stringify({uuid:a,contextIds:r,mtUserId:s,sourceType:"MEI_TUAN",mini_program_token:o}),method:"POST",success:function(r){var i=(r&&r.data||{}).data;if(i){var u=[];if(Object.keys(i).map((function(t){var r=i[t];r.pass&&(c=!0,e.forEach((function(e){Number(e.id)!==Number(t)||0!==e.group&&r.groupNo!==e.group||(e.status=i[t],u.push(e))})))})),u.length>0)return void t(u);if(!c)return void t(n);t([])}else t(n)},fail:function(){t(n)}})}}))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/user-portrait-container/index.js'});require("lancer-async/components/user-portrait-container/index.js");$gwx14_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_72 || [];
function gz$gwx14_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'previewQrcode'])
Z([3,'container'])
Z([3,'背景图片'])
Z([3,'image'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageWithQrcode']])
Z([3,'imageError'])
Z([3,'qrcode'])
Z([[7],[3,'qrCodeUrl']])
Z(z[6])
Z([[7],[3,'decorationQRCodeUrl']])
Z([3,'display:none;'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_72=true;
var x=['./lancer-async/components/v3-join-long-press/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_72_1()
var lCW=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aDW=_mz(z,'image',['alt',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(lCW,aDW)
var tEW=_mz(z,'image',['binderror',6,'class',1,'src',2],[],e,s,gg)
_(lCW,tEW)
_(r,lCW)
var eFW=_mz(z,'image',['binderror',9,'src',1,'style',2],[],e,s,gg)
_(r,eFW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/v3-join-long-press/index.wxml'] = [$gwx14_XC_72, './lancer-async/components/v3-join-long-press/index.wxml'];else __wxAppCode__['lancer-async/components/v3-join-long-press/index.wxml'] = $gwx14_XC_72( './lancer-async/components/v3-join-long-press/index.wxml' );
	;__wxRoute = "lancer-async/components/v3-join-long-press/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/v3-join-long-press/index.js";define("lancer-async/components/v3-join-long-press/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=require("../../utils/utils.js").msgReport,i=getApp();Component({properties:{lancer:Object,corpId:String,orgId:String,dimensionType:String,backupCityId:String,cityLinks:String,bgImageWithQrcode:String,bgForUpperWX8:String,useMockCity:Boolean,mockCity:String},data:{qrCodeUrl:"https://p0.meituan.net/travelcube/6e29b25f8a58c28387fb2e4fb9c32ec067235.png"},attached:function(){var r=this;return t(e().mark((function t(){var n,a,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.data.bgForUpperWX8,r.setData({bgStyle:n}),e.next=4,r.getCityId();case 4:try{r.links=JSON.parse(r.data.cityLinks)}catch(e){console.log("====>>>> json parse error",e),r.links={}}return e.next=7,r.getQrcode();case 7:a=e.sent,i=a.qrCodeUrl,o=a.decorationQRCodeUrl,r.setData({qrCodeUrl:i,decorationQRCodeUrl:o}),console.log("================",i,o);case 12:case"end":return e.stop()}}),t)})))()},methods:{getCityId:function(){var e=this,t=this.data.backupCityId||"0";return new Promise((function(r){e.cityId?r(e.cityId):i.getLocation().then((function(a){var i=a.latitude,o=a.longitude;i&&o?n.request({url:"https://i.meituan.com/evolve/postition/getidbycoordinate",data:{longitude:o,latitude:i},success:function(n){var a=n.data,i=(a.code,a.data),o=i&&i[0]?i[0]:t;e.cityId=o,r(o)},fail:function(){r(t)}}):r(t)})).catch((function(){r(t)}))}))},getQrcode:function(){var r=this;return t(e().mark((function t(){var a,i,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getCityId();case 2:return a=e.sent,i=r.data.backupCityId||"0",o=r.links[""+a]?a:i,r.data.useMockCity&&(o=r.data.mockCity),e.abrupt("return",n.request({url:"https://web.meituan.com/api/corp/liveCodeTag",data:{corpId:r.data.corpId,orgId:+r.data.orgId,dimensionType:+r.data.dimensionType,dimensionCode:o}}).then((function(e){var t=(e||{}).data||{},r=t.code,n=t.data;return 0===r&&n?n:{}})).catch((function(){return{}})));case 7:case"end":return e.stop()}}),t)})))()},previewQrcode:function(){var e=this.data,t=e.decorationQRCodeUrl,n=e.qrCodeUrl,a=t||n;a&&r.previewImage({_mt:{sceneToken:"pt-65ea0d87e57cce6d"},urls:[a]})},imageError:function(){var e=this.data.qrCodeUrl;a({sec_category:"进群二维码图片加载失败",content:e})}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/v3-join-long-press/index.js'});require("lancer-async/components/v3-join-long-press/index.js");